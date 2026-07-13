
function cl () { let tb=document.querySelectorAll(".tbb")
    let mk=[]
    for(let i=0; i<tb.length; i++){
        mk[i]=Number(tb[i].value) || 0; 
    }
    let mkk=[]; let s=0; let k=0
    for(i=0; i<10 ;i++){ mkk[i] = [];
        for(let j=0;j<3; j++) { mkk[i][j]=mk[k]; k++;}  }
      
     for(let i=0; i<10 ;i++){
        if(i==0) s=s+(mkk[i][0]*0.6+mkk[i][2]*0.4)*5 ;
            else if(i==1) s=s+(mkk[i][0]*0.6+mkk[i][2]*0.2+mkk[i][1]*0.2)*5;
                else if(i==2 || i==4) s=s+(mkk[i][0]*0.6+mkk[i][2]*0.4)*4;
                    else if(i==3 || i==5) s=s+(mkk[i][0]*0.6+mkk[i][2]*0.2+mkk[i][1]*0.2)*4;
                        else if(i==6 || i==8 || i==9) s=s+(mkk[i][0]+mkk[i][2]+mkk[i][1])
                            else if(i==7) s=s+(mkk[i][0]*0.6+mkk[i][2]*0.4); } 
                console.log(s)

                avg=s/(4*4+5*2+4);
                document.getElementById("rs").textContent=avg;


}
let arr=[1,5,7,8];
for(i=0; i<arr.length; i++){
    let min=arr[i];
    let minIndex=i;
    for(let j=i+1; j<arr.length; j++){
        if(arr[j]<min){
            min=arr[j];
            minIndex=j;
        }
        let temp=arr[minIndex];
        arr[minIndex]=arr[i];
        arr[i]=temp;


    }    }
    console.log(arr);

