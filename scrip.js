var value='';
var dis=[];
var current=document.querySelector("#current");
function display(item){
dis.push(item);
for(var i=0; i<dis.length;i++){
    if(dis[i]==='%'){
        dis[i]="*1/100";
    }
}
console.log(dis)
    current.value=dis.join('');
   console.log(current.value)
  
}


   
var result='';
function operation(){
    // console.log(current.value)

    result=current.value;
    

    
    var calculated=eval(result);
    console.log(calculated)
    current.value=calculated;

}
console.log(value)
function del(){
    var current=document.querySelector("#current");

    current.value='';
    dis.length=0;
}
function onedel(){
    dis.length--;
var del=current.value;
current.value=del.slice(0,-1);
}


