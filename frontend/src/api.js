import {API_BASE_URL} from './config';
export class ApiError extends Error{constructor(status,message,data=null){super(message);this.status=status;this.data=data;this.name='ApiError'}}
let unauthorizedHandler=null; export const setUnauthorizedHandler=fn=>{unauthorizedHandler=fn}; export const getToken=()=>localStorage.getItem('supportpilot_token');
export async function apiFetch(path,options={}){const {body,token,headers={},...rest}=options;const authToken=token??getToken();const h={Accept:'application/json',...headers};if(body!==undefined&&!(body instanceof FormData))h['Content-Type']='application/json';if(authToken)h.Authorization=`Bearer ${authToken}`;let r;try{r=await fetch(`${API_BASE_URL}${path}`,{...rest,headers:h,body:body===undefined?undefined:(body instanceof FormData?body:JSON.stringify(body))})}catch{throw new ApiError(0,'Cannot reach the SupportPilot API. Make sure the backend is running.')}const text=await r.text();let data=null;try{data=text?JSON.parse(text):null}catch{data=text}if(r.status===401){unauthorizedHandler?.();throw new ApiError(401,data?.detail||'Your session has expired.',data)}if(!r.ok)throw new ApiError(r.status,data?.detail||data?.message||`Request failed (${r.status})`,data);return data}
const qs=p=>new URLSearchParams(Object.entries(p).filter(([,v])=>v!==''&&v!==null&&v!==undefined)).toString();
export const api={login:(email,password)=>apiFetch('/auth/login',{method:'POST',body:{email,password}}),register:p=>apiFetch('/auth/register',{method:'POST',body:p}),me:()=>apiFetch('/auth/me'),tickets:p=>apiFetch(`/tickets?${qs(p||{})}`),ticket:id=>apiFetch(`/tickets/${id}`),createTicket:p=>apiFetch('/tickets',{method:'POST',body:p}),history:id=>apiFetch(`/tickets/${id}/history`),response:id=>apiFetch(`/tickets/${id}/response`),resolve:id=>apiFetch(`/tickets/${id}/resolve`,{method:'POST'}),feedback:id=>apiFetch(`/tickets/${id}/feedback`),submitFeedback:(id,p)=>apiFetch(`/tickets/${id}/feedback`,{method:'POST',body:p}),escalation:id=>apiFetch(`/tickets/${id}/escalation`),escalate:(id,reason)=>apiFetch(`/tickets/${id}/escalate`,{method:'POST',body:{reason}}),status:(id,status)=>apiFetch(`/tickets/${id}/status`,{method:'PATCH',body:{status}}),reopen:(id,reason)=>apiFetch(`/tickets/${id}/reopen`,{method:'POST',body:{reason}}),stats:()=>apiFetch('/stats'),ragStats:()=>apiFetch('/rag/stats'),kbArticles:p=>apiFetch(`/kb/articles?${qs(p||{})}`),kbArticle:id=>apiFetch(`/kb/articles/${id}`),kbSearch:(q,category)=>apiFetch(`/kb/search?${qs({q,category})}`),notifications:()=>apiFetch('/notifications'),integrationsStatus:()=>apiFetch('/integrations/status'),jiraTicket:id=>apiFetch(`/tickets/${id}/jira`),users:p=>apiFetch(`/users?${qs(p||{})}`),bulkTickets:file=>{const fd=new FormData();fd.append('file',file);return apiFetch('/tickets/bulk',{method:'POST',body:fd})}};

export async function jiraTicketForEmployee(id) {
  const token = getToken();
  const response = await fetch(`${API_BASE_URL}/tickets/${id}/jira`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (response.status === 401) {
    unauthorizedHandler?.();
    throw new ApiError(401, 'Your session has expired.');
  }
  if (response.status === 403) return { linked: false };
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (!response.ok) throw new ApiError(response.status, data?.detail || `Request failed (${response.status})`, data);
  return data;
}


export const escalationApi = {
  list: (params) => apiFetch(`/escalations?${qs(params || {})}`),
  accept: (id) => apiFetch(`/escalations/${id}/accept`, { method: "POST" }),
  assign: (id, userId) => apiFetch(`/escalations/${id}/assign`, {
    method: "POST",
    body: { user_id: userId }
  }),
  addNote: (id, note, visibleToUser = false) => apiFetch(`/escalations/${id}/notes`, {
    method: "POST",
    body: { note, visible_to_user: visibleToUser }
  }),
  resolve: (id, notes) => apiFetch(`/escalations/${id}/resolve`, {
    method: "POST",
    body: { notes }
  })
};

export const analyticsApi = {
  escalations: () => apiFetch('/analytics/escalations'),
  overview: () => apiFetch('/analytics/overview'),
  trends: (days = 30) => apiFetch(`/analytics/trends?${qs({ days })}`),
  categories: () => apiFetch('/analytics/categories'),
  agents: () => apiFetch('/analytics/agent-performance'),
  satisfaction: () => apiFetch('/analytics/satisfaction'),
  recurringIssues: () => apiFetch('/analytics/recurring-issues'),
  summaryReport: (format = 'csv') => apiFetch(`/reports/summary?${qs({ format })}`),
};

export const userApi = {
  jiraTicket: id => apiFetch(`/tickets/${id}/jira`),
};

export async function downloadSummaryReport(format = 'csv') {
  const authToken = getToken();
  const response = await fetch(`${API_BASE_URL}/reports/summary?${qs({ format })}`, {
    headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
  });
  if (response.status === 401) {
    unauthorizedHandler?.();
    throw new ApiError(401, 'Your session has expired.');
  }
  if (!response.ok) {
    const text = await response.text();
    let data;
    try { data = text ? JSON.parse(text) : null; } catch { data = null; }
    throw new ApiError(response.status, data?.detail || `Request failed (${response.status})`, data);
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `supportpilot-summary.${format}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
