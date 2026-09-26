// The runtime provides wx. Platform calls are isolated to the WeChat client.
declare const wx: any;
declare const worker: {onMessage(fn:(data:any)=>void):void;postMessage(data:any):void};
