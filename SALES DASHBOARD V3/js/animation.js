function animateValue(id,start,end,duration){

    let obj=document.getElementById(id);

    let startTime=null;

    function animation(currentTime){

        if(!startTime) startTime=currentTime;

        const progress=Math.min((currentTime-startTime)/duration,1);

        const value=start+(end-start)*progress;

        obj.innerHTML=formatCurrency(value);

        if(progress<1){

            requestAnimationFrame(animation);

        }

    }

    requestAnimationFrame(animation);

}