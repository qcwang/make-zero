#include "harder-engine.hpp"
#include "obstacle-quality.hpp"
#include <sstream>
unsigned adjacent(int i){unsigned b=0;int r=i/5,c=i%5;if(r)b|=1u<<(i-5);if(r<4)b|=1u<<(i+5);if(c)b|=1u<<(i-1);if(c<4)b|=1u<<(i+1);return b;}
struct Embedding {
 array<unsigned,25> graph{};array<int,25> map;vector<int> vertices;mt19937&rng;unsigned occupied;int visits=0;
 Embedding(mt19937&r,unsigned walls):rng(r),occupied(walls){map.fill(-1);}
 void edge(int a,int b){graph[a]|=1u<<b;graph[b]|=1u<<a;}
 bool dfs(int left){if(!left)return true;if(++visits>12000)return false;int chosen=-1,best=10000;unsigned choices=0;
  for(int v:vertices)if(map[v]<0){unsigned domain=((1u<<25)-1)&~occupied;for(int w:vertices)if((graph[v]&(1u<<w))&&map[w]>=0)domain&=adjacent(map[w]);int n=__builtin_popcount(domain);if(!n)return false;int score=n*10-__builtin_popcount(graph[v]);if(score<best){best=score;chosen=v;choices=domain;}}
  if(chosen<0)return false;vector<int> cells;while(choices){int c=__builtin_ctz(choices);choices&=choices-1;cells.push_back(c);}shuffle(cells.begin(),cells.end(),rng);
  for(int c:cells){map[chosen]=c;occupied|=1u<<c;if(dfs(left-1))return true;occupied&=~(1u<<c);map[chosen]=-1;}return false;
 }
};
bool replay(const Puzzle&p,const vector<Move>&path){State s=p.start;for(auto m:path){auto opts=actions(p,s);auto it=find_if(opts.begin(),opts.end(),[&](auto &x){return x.first.f==m.f&&x.first.t==m.t&&x.first.remote==m.remote;});if(it==opts.end())return false;s=it->second;}return heuristic(s,25)==0;}
void normalize(const Puzzle&p,vector<Move>&path){State state=p.start;for(auto&m:path){if(!m.remote&&kind(state.b[m.f])==2&&kind(state.b[m.t])==2&&val(state.b[m.f])==val(state.b[m.t])){m.remote=true;if(m.f>m.t)swap(m.f,m.t);}auto opts=actions(p,state);auto it=find_if(opts.begin(),opts.end(),[&](auto&x){return x.first.f==m.f&&x.first.t==m.t&&x.first.remote==m.remote;});if(it==opts.end())throw runtime_error("invalid normalization");state=it->second;}}
void printPath(const vector<Move>&path){cout<<"[";for(int i=0;i<(int)path.size();i++)cout<<(i?",":"")<<"{\"from\":"<<path[i].f<<",\"to\":"<<path[i].t<<(path[i].remote?",\"kind\":\"magnet\"":"")<<"}";cout<<"]";}
int main(int argc,char**argv){int lo=argc>1?stoi(argv[1]):3,hi=argc>2?stoi(argv[2]):100;int count;cin>>count;
 for(int z=0;z<count;z++){Puzzle old;int id,optimal;cin>>id>>old.size>>optimal;old.n=old.size*old.size;for(int i=0;i<old.n;i++){int b;cin>>b;old.start.b[i]=b;}cin>>old.stones>>old.bridges;for(int i=0;i<old.n;i++)cin>>old.portal[i]>>old.arrow[i];for(int i=0;i<old.n;i++)if(old.portal[i]>i)old.portals.push_back({i,old.portal[i]});int gates;cin>>gates;for(int i=0;i<gates;i++){int a,b;cin>>a>>b;old.gates.push_back({a,b});old.sw[a]=i;old.door[b]=i;}int length;cin>>length;vector<Move> original;for(int j=0;j<length;j++){int f,t,r;cin>>f>>t>>r;original.push_back({f,t,bool(r)});}if(id<lo||id>hi)continue;if(argc>4&&string(argv[4]).find(","+to_string(id)+",")==string::npos)continue;
  vector<pair<int,int>> firstPairs;unsigned touched=0;vector<bool> iceCut(length);State cursor=old.start;for(int j=0;j<length;j++){auto m=original[j];if(!(touched&(1u<<m.f))&&!(touched&(1u<<m.t))&&cursor.b[m.f]&&cursor.b[m.t])firstPairs.push_back({m.f,m.t});touched|=(1u<<m.f)|(1u<<m.t);if(!m.remote&&old.portal[m.t]>=0)touched|=1u<<old.portal[m.t];iceCut[j]=!m.remote&&kind(cursor.b[m.t])==1&&val(cursor.b[m.f])==val(cursor.b[m.t]);auto opts=actions(old,cursor);auto it=find_if(opts.begin(),opts.end(),[&](auto&x){return x.first.f==m.f&&x.first.t==m.t&&x.first.remote==m.remote;});if(it==opts.end())return 3;cursor=it->second;}
  bool active[25]={};for(int i=0;i<25;i++)active[i]=old.start.b[i]||old.portal[i]>=0||old.door[i]>=0||old.sw[i]>=0||(old.bridges&(1u<<i));for(auto m:original)active[m.f]=active[m.t]=true;
  bool accepted=false;long stats[8]={};
  for(int attempt=(id==lo&&argc>3?stoi(argv[3]):1);attempt<=20000&&!accepted;attempt++){
   if(attempt%100==0){cerr<<"TRY "<<id<<" "<<attempt;for(auto v:stats)cerr<<" "<<v;cerr<<endl;}
   int seed=700001+id*10007+attempt*7919;mt19937 rng(seed);
   vector<int> eligible;for(int j=0;j<length;j++)if(!original[j].remote){auto m=original[j];int repeats=0;for(auto q:original)if(!q.remote&&((q.f==m.f&&q.t==m.t)||(q.f==m.t&&q.t==m.f)))repeats++;if(repeats==1){unsigned reach=1u<<m.f;for(;;){unsigned before=reach;for(int k=0;k<length;k++)if(k!=j&&!original[k].remote){auto q=original[k];if(reach&(1u<<q.f))reach|=1u<<q.t;if(reach&(1u<<q.t))reach|=1u<<q.f;}if(before==reach)break;}if(!(reach&(1u<<m.t)))eligible.push_back(j);}}if(eligible.empty())return 2;
   vector<int> frozen;for(int j:eligible)if(iceCut[j])frozen.push_back(j);if(!frozen.empty()&&attempt%4!=0)eligible=frozen;int cut=eligible[rng()%eligible.size()];auto cutMove=original[cut];
   vector<int> inside={6,7,8,11,12,13,16,17,18};int wall=inside[rng()%inside.size()],along=rng()%2?1:5,around=along==1?(rng()%2?5:-5):(rng()%2?1:-1);int src=wall-along,dst=wall+along;vector<int> corridor={src+around,wall+around,dst+around};int stoneCount=1;inside={wall};unsigned walls=1u<<wall,reserved=walls;for(int c:corridor)reserved|=1u<<c;
   Embedding e(rng,reserved|(1u<<src)|(1u<<dst));e.map[cutMove.f]=src;e.map[cutMove.t]=dst;for(int i=0;i<25;i++)if(active[i])e.vertices.push_back(i);shuffle(e.vertices.begin(),e.vertices.end(),rng);for(int j=0;j<length;j++)if(j!=cut&&!original[j].remote)e.edge(original[j].f,original[j].t);if(!e.dfs(e.vertices.size()-2)){stats[0]++;continue;}
   Puzzle p;p.size=5;p.n=25;p.stones=walls;for(int i:e.vertices){int j=e.map[i];p.start.b[j]=old.start.b[i];if(old.bridges&(1u<<i))p.bridges|=1u<<j;}
   for(auto [a,b]:old.portals){a=e.map[a];b=e.map[b];p.portals.push_back({a,b});p.portal[a]=b;p.portal[b]=a;}
   for(auto [a,b]:old.gates){a=e.map[a];b=e.map[b];int k=p.gates.size();p.gates.push_back({a,b});p.sw[a]=k;p.door[b]=k;}
   vector<Move> proof;for(int j=0;j<length;j++){auto m=original[j];int a=e.map[m.f],b=e.map[m.t];if(!m.remote&&old.arrow[m.f]>=0&&m.f!=cutMove.f&&m.f!=cutMove.t)p.arrow[a]=b;if(j==cut){proof.push_back({a,corridor[0],false});proof.push_back({corridor[0],corridor[1],false});proof.push_back({corridor[1],corridor[2],false});proof.push_back({corridor[2],b,false});}else{if(m.remote&&a>b)swap(a,b);proof.push_back({a,b,m.remote});}}
   for(int j=0;j<3;j++)p.arrow[corridor[j]]=j==2?dst:corridor[j+1];
   for(auto [a,b]:firstPairs){int f=e.map[a],t=e.map[b],diff=abs(val(p.start.b[f])-val(p.start.b[t])),v=1+rng()%(9-diff);bool flip=rng()%2;p.start.b[f]=(flip?v+diff:v)+10*kind(p.start.b[f]);p.start.b[t]=(flip?v:v+diff)+10*kind(p.start.b[t]);}

   int extra=6;vector<int> candidates;for(int i=0;i<25;i++)if(i!=src&&i!=dst&&kind(p.start.b[i])!=1&&p.portal[i]<0&&p.door[i]<0&&p.sw[i]<0&&p.arrow[i]<0&&!(p.bridges&(1u<<i))&&!(p.stones&(1u<<i)))candidates.push_back(i);shuffle(candidates.begin(),candidates.end(),rng);for(int i:candidates){if(!extra)break;int target=-1;bool mixed=false;for(auto m:proof)if(m.f==i&&!m.remote){if(target>=0&&target!=m.t)mixed=true;target=m.t;}if(target>=0&&!mixed){p.arrow[i]=target;extra--;}}
   int rows[5]={},cols[5]={};for(int i=0;i<25;i++)if(p.start.b[i]){rows[i/5]++;cols[i%5]++;}bool fills=true;for(int i=0;i<5;i++)if(!rows[i]||!cols[i])fills=false;if(!fills||rows[0]<2||rows[4]<2||cols[0]<2||cols[4]<2||!replay(p,proof)){stats[1]++;continue;}
   if(greedy(p,32)>0){stats[2]++;continue;}
   Puzzle open=p;open.stones=0;
   vector<Move> shortcut;for(int j=0;j<length;j++){auto m=original[j];int a=e.map[m.f],b=e.map[m.t];if(j==cut){shortcut.push_back({a,wall,false});shortcut.push_back({wall,b,false});}else{if(m.remote&&a>b)swap(a,b);shortcut.push_back({a,b,m.remote});}}
   if(!replay(open,shortcut))throw runtime_error("shortcut construction invalid");
   Solver blocked(p,60000000);if(!blocked.solve(optimal+3)){stats[4]++;continue;}if((int)blocked.answer.size()<optimal){stats[5]++;continue;}
   long relaxedNodes=0;bool relaxedProven=false;
   if(shortcut.size()>=blocked.answer.size()){Solver relaxed(open,3000000);if(!relaxed.solve((int)blocked.answer.size()-1)){stats[3]++;continue;}shortcut=relaxed.answer;relaxedNodes=relaxed.nodes;relaxedProven=true;}
   normalize(p,blocked.answer);normalize(open,shortcut);if(!quality(p,blocked.answer)){stats[6]++;continue;}
   if(greedy(p,128)>0){stats[7]++;continue;}
   vector<pair<int,vector<Move>>> tests={{wall,shortcut}};
   ostringstream buf;auto* prev=cout.rdbuf(buf.rdbuf());output(p,id,seed,blocked.answer,blocked.nodes,0,attempt);cout.rdbuf(prev);string result=buf.str();result.resize(result.find_last_of('}'));cout<<result<<",\"stoneAudit\":{\"withoutStonesOptimalSteps\":"<<shortcut.size()<<",\"withoutStonesOptimalProven\":"<<(relaxedProven?"true":"false")<<",\"withoutStonesNodes\":"<<relaxedNodes<<",\"withoutStonesSolution\":";printPath(shortcut);cout<<",\"individual\":[";for(int j=0;j<(int)tests.size();j++){cout<<(j?",":"")<<"{\"cell\":"<<tests[j].first<<",\"optimalSteps\":"<<tests[j].second.size()<<",\"solution\":";printPath(tests[j].second);cout<<"}";}cout<<"]}}"<<endl;cerr<<"ACCEPT "<<id<<" stones "<<stoneCount<<" with "<<blocked.answer.size()<<" without "<<shortcut.size()<<" nodes "<<blocked.nodes<<" attempt "<<attempt<<endl;accepted=true;
  }if(!accepted){cerr<<"FAILED "<<id<<endl;return 1;}
 }
}
