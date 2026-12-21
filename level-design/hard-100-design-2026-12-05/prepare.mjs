// v5 is rebuilt only from accepted, independently replayed candidates.
// The previous designs are preserved under archive/v3/ and archive/v4/.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const dir=new URL('./',import.meta.url);
const result=spawnSync(process.execPath,['--import','tsx',fileURLToPath(new URL('prepare-v5.ts',dir)),'--final'],{cwd:new URL('../../code/',dir),stdio:'inherit'});
if(result.error)throw result.error;
process.exit(result.status??1);
