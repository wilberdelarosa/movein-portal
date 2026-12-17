import pg from 'pg';
import {crearServidor} from './server.js';
if(!process.env.DATABASE_URL) throw new Error('DATABASE_URL es obligatorio');
const port=Number(process.env.PORT || 3001); if(!Number.isInteger(port)||port<1||port>65535) throw new Error('PORT inválido');
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL});
const server=crearServidor(pool,{canonicoDev:process.env.MOVEIN_CANONICO_DEV==='1',raizMedios:process.env.MOVEIN_MEDIOS_DEV}); server.listen(port,'127.0.0.1',()=>console.log(`Servicio de desarrollo en 127.0.0.1:${port}`));
for (const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>server.close(()=>pool.end()));
