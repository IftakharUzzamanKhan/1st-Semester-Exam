const allcategory = () => {
  const outputValues = document.getElementById("randomApiDatas");

  outputValues.innerHTML = "";

  fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    .then((e) => e.json())
    .then((data) => {
      showCategory(data);
    });
  const showCategory = (data) => {
    const alldata = data.categories;
    console.log(alldata);

    alldata.map((data) => {
      const createElement = document.createElement("div");

      createElement.classList.add("apple");
      createElement.innerHTML = `
             <div>
                   <div> <a href="category.html?id1=${data.idCategory}"><img src=${data.strCategoryThumb} alt="">
                  
                   </a>
                   </div>
                <div class="textDiv">
                  <h2> ${data.strCategory}</h2>

               </div>

             </div>
            `;

      outputValues.appendChild(createElement);
    });
  };
};

allcategory();

getValuefunction = () => {
  const inputvalue = document.getElementById("inputvalues").value;
  const inputvalueRemoveal = document.getElementById("inputvalues");
  const outputValues = document.getElementById("outputValue");
  outputValues.innerHTML = "";

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputvalue}`)
    .then((e) => e.json())
    .then((data) => {
      console.log(data);

      showingApidata(data);
    });

  showingApidata = (data) => {
    let apidata = data;
    console.log(apidata);

    if (apidata.meals != null) {
      apidata.meals.map((data) => {
        const createElement = document.createElement("div");

        createElement.classList.add("apple");
        createElement.innerHTML = `
             <div>
            
             
               <div> <a href="apifulldata.html?id=${data.idMeal}"><img src=${data.strMealThumb} alt="">
                </a>
              </div>
                <div class="textDiv">
                  <h2> ${data.strMeal}</h2>
                  
                 </div>
             
            
              
              </div>
            `;

        outputValues.appendChild(createElement);
      });
    } else {
      outputValues.innerHTML = "data not found";
    }
  };

  inputvalueRemoveal.value = "";
};
const inputField = document.getElementById("inputvalues");
inputField.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    getValuefunction();
  }
});
