require('dotenv').config();
const axios = require('axios');
const BASE_URL = 'https://pms.oasys.co';
const USERNAME = process.env.PMS_USERNAME;
const PASSWORD = process.env.PMS_PASSWORD;
const USER_ID = 14;
const MANAGER_IDS = [6,9,10,14,19,20,23,108,107,105,106,1,348];
const now = new Date();
const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
const day = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',weekday:'short'}).format(now);
const entries = [
[5428,'09:00','10:00','1h','Validate the QA Environment Smoke Testing'],
[5401,'10:00','11:00','1h','RJ Hospital Onboarding Process'],
[5402,'11:00','12:00','1h','Validate the QA Environment Smoke Testing'],
[104,'12:00','13:00','1h','Lunch'],
[5403,'13:00','14:00','1h','E Consultation Bugs Validation'],
[5400,'14:00','15:00','1h','Validate Oasys Mart APK'],
[5404,'15:00','16:00','1h','Production Bug Validation'],
[5931,'16:00','18:00','2h','Testcase preparation for Kenya HMIS']
].map(([issue_id,start_time,end_time,hours,work_description])=>({date:today,issue_id,start_time,end_time,hours,activity_id:5,work_description}));
const api = axios.create({baseURL:BASE_URL,timeout:30000,headers:{Accept:'application/json','Content-Type':'application/json'}});
async function main(){
 if(['Sat','Sun'].includes(day)){console.log('Weekend: skipped');return;}
 console.log('Timesheet date:',today); console.table(entries);
 if(process.env.DRY_RUN !== 'false'){console.log('Preview only: no API calls made');return;}
 if(!USERNAME || !PASSWORD) throw new Error('Missing PMS credentials');
 const {data}=await api.post('/api/auth/login',{username:USERNAME,password:PASSWORD});
 const token=data.token||data.access_token||data.jwt||data.data?.token;
 if(!token) throw new Error('Bearer token missing');
 let success=0,failed=0;
 for(const entry of entries){
  try{await api.post('/api/timesheet/create_time_entries',{...entry,user_id:USER_ID,manager_ids:MANAGER_IDS},{headers:{Authorization:`Bearer ${token}`,username:USERNAME}});success++;console.log('HTTP success:',entry.issue_id);}
  catch(error){failed++;console.error('Failed:',entry.issue_id,error.response?.status||error.code||'Unknown error');}
 }
 console.log({success,failed});if(failed)process.exitCode=1;
}
main().catch(error=>{console.error('Process failed:',error.response?.status||error.code|| (error.isAxiosError?'API error':error.message));process.exitCode=1;});
