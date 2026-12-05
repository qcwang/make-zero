#include <algorithm>
#include <array>
#include <chrono>
#include <cstring>
#include <fstream>
#include <iostream>
#include <random>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
struct State {array<unsigned char,25> b{}; unsigned open=0,fallen=0;};
struct Move {int f,t; bool remote=false;};
struct Puzzle {int size=4,n=16;State start;unsigned stones=0,bridges=0;array<int,25> portal,arrow,door,sw;vector<pair<int,int>> portals,gates;Puzzle(){portal.fill(-1);arrow.fill(-1);door.fill(-1);sw.fill(-1);}};
int val(int x){return x%10;} int kind(int x){return x/10;}
string key(const State&s,int n){string k((char*)s.b.data(),n);k.append((char*)&s.open,4);k.append((char*)&s.fallen,4);return k;}
unordered_map<unsigned long long,int> numericCache;
int numericBound(unsigned long long code){
 auto it=numericCache.find(code);if(it!=numericCache.end())return it->second;
 int f[10]={},n=0,sum=0,mx=0,pairs=0;for(int v=1;v<=9;v++){f[v]=(code>>((v-1)*5))&31;n+=f[v];sum+=v*f[v];pairs+=f[v]/2;if(f[v])mx=v;}
 if(!n)return 0;if(n==1||sum%2||mx>sum-mx)return 1000;
 int lower=max((n+1)/2,(2*n-pairs+2)/3),best=1000;
 for(int a=1;a<=9;a++)if(f[a])for(int b=a;b<=9;b++)if(f[b]&&(a!=b||f[a]>=2)){
  auto next=code-(1ull<<((a-1)*5))-(1ull<<((b-1)*5));if(a!=b)next+=1ull<<((b-a-1)*5);
  best=min(best,1+numericBound(next));if(best==lower){numericCache[code]=best;return best;}
 }
 numericCache[code]=best;return best;
}
int heuristic(const State&s,int n){int count=0,sum=0,largest=0,freq[10]={};for(int i=0;i<n;i++){int v=val(s.b[i]);if(v){count++;sum+=v;largest=max(largest,v);freq[v]++;}}if(!count)return 0;if(count==1||sum%2||largest>sum-largest)return 1000;int pairs=0;for(int v=1;v<10;v++)pairs+=freq[v]/2;unsigned long long code=0;for(int v=1;v<=9;v++)code|=(unsigned long long)freq[v]<<((v-1)*5);return numericBound(code);}
vector<pair<Move,State>> actions(const Puzzle&p,const State&s){vector<pair<Move,State>> out;for(int f=0;f<p.n;f++){int a=val(s.b[f]);if(!a)continue;unsigned targets=0;int row=f/p.size,col=f%p.size;if(row>0)targets|=1u<<(f-p.size);if(row+1<p.size)targets|=1u<<(f+p.size);if(col>0)targets|=1u<<(f-1);if(col+1<p.size)targets|=1u<<(f+1);if(kind(s.b[f])==2)for(int j=f+1;j<p.n;j++)if(s.b[j]==s.b[f])targets|=1u<<j;while(targets){int t=__builtin_ctz(targets);targets&=targets-1;int b=val(s.b[t]);bool remote=t>f&&kind(s.b[f])==2&&kind(s.b[t])==2&&a==b;if(remote){State z=s;z.b[f]=z.b[t]=0;z.fallen|=p.bridges&((1u<<f)|(1u<<t));out.push_back({{f,t,true},z});}if(kind(s.b[f])==1||abs(f/p.size-t/p.size)+abs(f%p.size-t%p.size)!=1||((p.stones|s.fallen)&(1u<<t))||(p.door[t]>=0&&!(s.open&(1u<<p.door[t])))||(p.arrow[f]>=0&&p.arrow[f]!=t))continue;int v=abs(a-b),k=b?kind(s.b[t]):kind(s.b[f]);State z=s;z.b[f]=0;z.b[t]=v?v+k*10:0;if(p.portal[t]>=0&&v){int exit=p.portal[t];if(z.b[exit])continue;z.b[exit]=z.b[t];z.b[t]=0;}if((p.bridges&(1u<<f))&&!z.b[f])z.fallen|=1u<<f;if((p.bridges&(1u<<t))&&s.b[t]&&!z.b[t])z.fallen|=1u<<t;for(int j=0;j<(int)p.gates.size();j++)if(z.b[p.gates[j].first])z.open|=1u<<j;out.push_back({{f,t,false},z});}}return out;}
struct StateKey{array<uint64_t,4> w{};StateKey(const State&s){memcpy(w.data(),s.b.data(),24);w[3]=uint64_t(s.b[24])|(uint64_t(s.open)<<8)|(uint64_t(s.fallen)<<24);}bool operator==(const StateKey&o)const{return w==o.w;}};
struct StateHash{size_t operator()(const StateKey&k)const{uint64_t h=0x9e3779b97f4a7c15ull;for(auto x:k.w){x^=x>>30;x*=0xbf58476d1ce4e5b9ull;x^=x>>27;x*=0x94d049bb133111ebull;x^=x>>31;h^=x+0x9e3779b97f4a7c15ull+(h<<6)+(h>>2);}return h;}};
struct Solver{const Puzzle&p;long nodes=0,limit;bool aborted=false;unordered_map<StateKey,int,StateHash> seen;vector<Move> path,answer;Solver(const Puzzle&x,long lim):p(x),limit(lim){}bool dfs(const State&s,int left,int known=-1){if(++nodes>limit){aborted=true;return false;}int h=known>=0?known:heuristic(s,p.n);if(!h){answer=path;return true;}if(h>left)return false;StateKey k(s);auto it=seen.find(k);if(it!=seen.end()&&it->second>=left)return false;seen[k]=left;struct Ranked{Move m;State z;int h;};vector<Ranked> opts;for(auto &[m,z]:actions(p,s)){int h=heuristic(z,p.n);if(h<=left-1)opts.push_back({m,z,h});}stable_sort(opts.begin(),opts.end(),[](const Ranked&a,const Ranked&b){return a.h<b.h;});for(auto &opt:opts){const Move&m=opt.m;const State&z=opt.z;path.push_back(m);if(dfs(z,left-1,opt.h))return true;path.pop_back();if(aborted)return false;}return false;}bool solve(int maxDepth){for(int depth=heuristic(p.start,p.n);depth<=maxDepth;depth++){seen.clear();path.clear();if(dfs(p.start,depth))return true;if(aborted)return false;}return false;}};
int greedy(const Puzzle&p,int trials,int seed=81371){int wins=0;for(int trial=0;trial<trials;trial++){mt19937 rng(seed+trial);State s=p.start;unordered_map<string,bool> seen;seen[key(s,p.n)]=true;for(int turn=0;turn<60;turn++){auto opts=actions(p,s);double best=-1e9;int ix=-1;for(int i=0;i<(int)opts.size();i++){auto&z=opts[i].second;if(seen.count(key(z,p.n)))continue;int removed=0,diff=0;for(int j=0;j<p.n;j++){removed+=(s.b[j]!=0)-(z.b[j]!=0);diff+=val(s.b[j])-val(z.b[j]);}double rank=removed*20+diff*.5+double(rng())/rng.max();if(rank>best){best=rank;ix=i;}}if(ix<0)break;s=opts[ix].second;seen[key(s,p.n)]=true;if(!heuristic(s,p.n)){wins++;break;}if(heuristic(s,p.n)>=1000)break;}}return wins;}
void output(const Puzzle&p,int id,int seed,const vector<Move>&sol,long nodes,int wins,int attempts){cout<<"{\"id\":"<<id<<",\"seed\":"<<seed<<",\"rows\":"<<p.size<<",\"cols\":"<<p.size<<",\"board\":[";for(int j=0;j<p.n;j++)cout<<(j?",":"")<<val(p.start.b[j]);cout<<"]";for(string type:{"stones","ice","magnets","bridges"}){cout<<",\""<<type<<"\":[";bool first=true;for(int j=0;j<p.n;j++){bool yes=type=="stones"?p.stones&(1u<<j):type=="bridges"?p.bridges&(1u<<j):type=="ice"?kind(p.start.b[j])==1:kind(p.start.b[j])==2;if(yes){cout<<(first?"":",")<<j;first=false;}}cout<<"]";}cout<<",\"portals\":[";for(int j=0;j<(int)p.portals.size();j++)cout<<(j?",":"")<<"["<<p.portals[j].first<<","<<p.portals[j].second<<"]";cout<<"],\"gates\":[";for(int j=0;j<(int)p.gates.size();j++)cout<<(j?",":"")<<"{\"switch\":"<<p.gates[j].first<<",\"door\":"<<p.gates[j].second<<"}";cout<<"],\"arrows\":[";bool first=true;for(int j=0;j<p.n;j++)if(p.arrow[j]>=0){int d=p.arrow[j]-j;cout<<(first?"":",")<<"{\"cell\":"<<j<<",\"direction\":\""<<(d==1?"right":d==-1?"left":d==p.size?"down":"up")<<"\"}";first=false;}cout<<"],\"solution\":[";for(int j=0;j<(int)sol.size();j++)cout<<(j?",":"")<<"{\"from\":"<<sol[j].f<<",\"to\":"<<sol[j].t<<(sol[j].remote?",\"kind\":\"magnet\"":"")<<"}";cout<<"],\"optimalSteps\":"<<sol.size()<<",\"optimalProven\":true,\"searchNodes\":"<<nodes<<",\"greedyWins\":"<<wins<<",\"greedyTrials\":128,\"candidatesTried\":"<<attempts<<"}"<<endl;}
