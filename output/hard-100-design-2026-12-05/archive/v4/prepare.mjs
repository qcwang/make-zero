// v4 is rebuilt only from accepted, independently replayed candidates.
// The previous v3 selector is preserved under archive/v3/.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const dir=new URL('./',import.meta.url);
const result=spawnSync(process.execPath,['--import','tsx',fileURLToPath(new URL('prepare-v4.ts',dir)),'--final'],{cwd:new URL('../../code/',dir),stdio:'inherit'});
if(result.error)throw result.error;
process.exit(result.status??1);
