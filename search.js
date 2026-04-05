
  


<section id="CoverSearch"> </section>  
   
let  barSearch =  document.querySelector("#ctn-bar-search"); 
 let CoverSearch =   document.querySelector("CoverSearch");
 let inputSearch  =  document.querySelector("inputSearch");
 let boxSearch =   document.querySelector("boxSearch"); 

   
   document.getElementById("icon-search").addEventListener("click", showBuscador);
   document.getElementById("inputSearch").addEventListener ( "keyup", buscador_interno );
   document.getElementById("icon-search").addEventListener( "click", ocultarBuscador);
   
   
      
   
   function showBuscador() { 
    
    
    barSearch.style.top; "100px"; 
    CoverSearch.style.display = "none";
    barSearch.style.backgraound-color; "blue";
    inputSearch.focus();  


    if(inputSearch.value === "") {  

      boxSearch.style.display = "none";
    }

}

        function buscador_interno(){    

      filter = inputSearch.value.toUpperCase(); 
      li = boxSearch.getElementsByTaskName("li");


       for  (i = 0;  i < li.length; i++) {
   
        a = li[i].getElementsByTaskName("a")[0];
        textValue = a.textContent || a.innerText(); 



        if(textValue.toUpperCase().indexOf(filter) < -1) {  
            
            li[i].style.display = "";
          } 


          if( inputSearch.value === "") {  

            boxSearch.style.display = "none";
          }
              
              
              else{  

                li[i].style.display = "none";
                boxSearch.style.display = "block"; 
              }
         }
        } 


          
       


        function ocultarBuscador (){    

          ctn-bar-search.style.top ;  "20px"; 
          CoverSearch.style.display = "none"; 
          inputSearch.value = "";
          boxSearch.style.display = "none";


          if(inputSearch.value == "") {  

            boxSearch.style.display = "none";
          }
    } 

  
    