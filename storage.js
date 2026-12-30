const Store={
get(k,d){try{return JSON.parse(localStorage.getItem('alp:'+k))??d}catch{return d}},
set(k,v){try{localStorage.setItem('alp:'+k,JSON.stringify(v))}catch{alert('Could not save. Browser storage is full or blocked.')}},
email(){return this.get('session',null)},
user(){return this.get('users',{})[this.email()]},
data(){return Object.assign({enrolled:[],lessons:{},quizzes:[],iq:[]},this.get('data:'+this.email(),{}))},
save(d){this.set('data:'+this.email(),d)}};
