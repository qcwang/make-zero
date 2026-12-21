#include "harder-engine.hpp"
#include "obstacle-quality.hpp"
#include <sstream>
unsigned adjacent(int i){unsigned b=0;int r=i/5,c=i%5;if(r)b|=1u<<(i-5);if(r<4)b|=1u<<(i+5);if(c)b|=1u<<(i-1);if(c<4)b|=1u<<(i+1);return b;}
struct Embedding {
 array<unsigned,25> graph{};array<int,25> map;vector<int> vertices;mt19937&rng;unsigned occupied;int visits=0;
 Embedding(mt19937&r,unsigned walls):rng(r),occupied(walls){map.fill(-1);}
 void edge(int a,int b){graph[a]|=1u<<b;graph[b]|=1u<<a;}
 bool dfs(int left){if(!left)return true;if(++visits>4000)return false;int chosen=-1,best=10000;unsigned choices=0;
  for(int v:vertices)if(map[v]<0){unsigned domain=((1u<<25)-1)&~occupied;for(int w:vertices)if((graph[v]&(1u<<w))&&map[w]>=0)domain&=adjacent(map[w]);int n=__builtin_popcount(domain);if(!n)return false;int score=n*10-__builtin_popcount(graph[v]);if(score<best){best=score;chosen=v;choices=domain;}}
  if(chosen<0)return false;vector<int> cells;while(choices){int c=__builtin_ctz(choices);choices&=choices-1;cells.push_back(c);}shuffle(cells.begin(),cells.end(),rng);
  for(int c:cells){map[chosen]=c;occupied|=1u<<c;if(dfs(left-1))return true;occupied&=~(1u<<c);map[chosen]=-1;}return false;
 }
};
bool replay(const Puzzle&p,const vector<Move>&path){State s=p.start;for(auto m:path){auto opts=actions(p,s);auto it=find_if(opts.begin(),opts.end(),[&](auto &x){return x.first.f==m.f&&x.first.t==m.t&&x.first.remote==m.remote;});if(it==opts.end())return false;s=it->second;}return heuristic(s,25)==0;}
void printPath(const vector<Move>&path){cout<<"[";for(int i=0;i<(int)path.size();i++)cout<<(i?",":"")<<"{\"from\":"<<path[i].f<<",\"to\":"<<path[i].t<<(path[i].remote?",\"kind\":\"magnet\"":"")<<"}";cout<<"]";}
int main(int argc,char**argv){int lo=argc>1?stoi(argv[1]):3,hi=argc>2?stoi(argv[2]):100;int count;cin>>count;
 for(int z=0;z<count;z++){Puzzle old;int id,optimal;cin>>id>>old.size>>optimal;old.n=old.size*old.size;for(int i=0;i<old.n;i++){int b;cin>>b;old.start.b[i]=b;}cin>>old.stones>>old.bridges;for(int i=0;i<old.n;i++)cin>>old.portal[i]>>old.arrow[i];for(int i=0;i<old.n;i++)if(old.portal[i]>i)old.portals.push_back({i,old.portal[i]});int gates;cin>>gates;for(int i=0;i<gates;i++){int a,b;cin>>a>>b;old.gates.push_back({a,b});old.sw[a]=i;old.door[b]=i;}int length;cin>>length;vector<Move> original;for(int j=0;j<length;j++){int f,t,r;cin>>f>>t>>r;original.push_back({f,t,bool(r)});}if(id<lo||id>hi)continue;
  bool active[25]={};for(int i=0;i<25;i++)active[i]=old.start.b[i]||old.portal[i]>=0||old.door[i]>=0||old.sw[i]>=0||(old.bridges&(1u<<i));for(auto m:original)active[m.f]=active[m.t]=true;
  bool accepted=false;long stats[8]={};
  for(int attempt=(id==lo&&argc>3?stoi(argv[3]):1);attempt<=5000&&!accepted;attempt++){
   if(attempt%25==0){cerr<<"TRY "<<id<<" "<<attempt;for(auto v:stats)cerr<<" "<<v;cerr<<endl;}
   int seed=600001+id*10007+attempt*7919;mt19937 rng(seed);vector<int> inside={6,7,8,11,12,13,16,17,18};shuffle(inside.begin(),inside.end(),rng);int stoneCount=attempt%3==0?2:1;unsigned walls=0;for(int j=0;j<stoneCount;j++)walls|=1u<<inside[j];Embedding e(rng,walls);for(int i=0;i<25;i++)if(active[i])e.vertices.push_back(i);shuffle(e.vertices.begin(),e.vertices.end(),rng);for(auto m:original)if(!m.remote)e.edge(m.f,m.t);if(!e.dfs(e.vertices.size())){stats[0]++;continue;}
   Puzzle p;p.size=5;p.n=25;p.stones=walls;for(int i:e.vertices){int j=e.map[i];p.start.b[j]=old.start.b[i];if(old.bridges&(1u<<i))p.bridges|=1u<<j;}
   for(auto [a,b]:old.portals){a=e.map[a];b=e.map[b];p.portals.push_back({a,b});p.portal[a]=b;p.portal[b]=a;}
   for(auto [a,b]:old.gates){a=e.map[a];b=e.map[b];int k=p.gates.size();p.gates.push_back({a,b});p.sw[a]=k;p.door[b]=k;}
   vector<Move> proof;for(auto m:original){int a=e.map[m.f],b=e.map[m.t];if(!m.remote&&old.arrow[m.f]>=0)p.arrow[a]=b;if(m.remote&&a>b)swap(a,b);proof.push_back({a,b,m.remote});}
   int rows[5]={},cols[5]={};for(int i=0;i<25;i++)if(p.start.b[i]){rows[i/5]++;cols[i%5]++;}bool fills=true;for(int i=0;i<5;i++)if(!rows[i]||!cols[i])fills=false;if(!fills||rows[0]<2||rows[4]<2||cols[0]<2||cols[4]<2||!replay(p,proof)){stats[1]++;continue;}
   if(greedy(p,32)>0){stats[2]++;continue;}
   Puzzle open=p;open.stones=0;Solver relaxed(open,1500000);if(!relaxed.solve(optimal-1)){stats[3]++;continue;}
   Solver blocked(p,5000000);if(!blocked.solve(optimal)){stats[4]++;continue;}if((int)blocked.answer.size()!=optimal){stats[5]++;continue;}if(!quality(p,blocked.answer)){stats[6]++;continue;}
   if(greedy(p,128)>0){stats[7]++;continue;}
   vector<pair<int,vector<Move>>> tests;bool essential=true;for(int j=0;j<stoneCount;j++){Puzzle q=p;q.stones&=~(1u<<inside[j]);Solver one(q,2000000);if(!one.solve(optimal-1)){essential=false;break;}tests.push_back({inside[j],one.answer});}if(!essential)continue;
   ostringstream buf;auto* prev=cout.rdbuf(buf.rdbuf());output(p,id,seed,blocked.answer,blocked.nodes,0,attempt);cout.rdbuf(prev);string result=buf.str();result.resize(result.find_last_of('}'));cout<<result<<",\"stoneAudit\":{\"withoutStonesOptimalSteps\":"<<relaxed.answer.size()<<",\"withoutStonesNodes\":"<<relaxed.nodes<<",\"withoutStonesSolution\":";printPath(relaxed.answer);cout<<",\"individual\":[";for(int j=0;j<(int)tests.size();j++){cout<<(j?",":"")<<"{\"cell\":"<<tests[j].first<<",\"optimalSteps\":"<<tests[j].second.size()<<",\"solution\":";printPath(tests[j].second);cout<<"}";}cout<<"]}}"<<endl;cerr<<"ACCEPT "<<id<<" stones "<<stoneCount<<" with "<<optimal<<" without "<<relaxed.answer.size()<<" nodes "<<blocked.nodes<<" attempt "<<attempt<<endl;accepted=true;
  }if(!accepted){cerr<<"FAILED "<<id<<endl;return 1;}
 }
}
