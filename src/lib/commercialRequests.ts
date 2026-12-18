export type RequestStatus='received'|'reviewing'|'answered'|'closed';
export type CommercialRequest={id:string;user_id:string;topic:string;message:string;status:RequestStatus;response:string;created_at:string;updated_at:string};
export const requestStatusLabels:Record<RequestStatus,[string,string]>={received:['Reçue','Received'],reviewing:['En étude','Under review'],answered:['Réponse disponible','Answered'],closed:['Clôturée','Closed']};
export const REQUEST_COLUMNS='id,user_id,topic,message,status,response,created_at,updated_at';
