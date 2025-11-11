const menuList = document.querySelector(".menu");
const loading = document.querySelector(".loading-text");
const searchInput = document.getElementById("search-input");
const buttonsContainer = document.querySelector(".buttons-container");

searchInput.addEventListener('input', searchInputByName)

let menuItem =[];


const featchMenuItem = async ()=>{
    try{
    const response = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s')
    const data = await response.data;
    console.log(data);

    menuItem = data.meals;
   
      
//categouri

const categories=  menuItem.reduce((acc,item)=>{
    if(!acc.includes(item.strCategory)){
        acc.push(item.strCategory)
    }
    return acc
}, ["all"]);
console.log(categories);

categoriesButton(categories);





    displayMenuitems(menuItem)
    }catch(error){
        menuList.innerHTML=`<h2  class="not-found-text">${error.message}</h2>`

    }
}




const displayMenuitems=(items)=>{

  
    menuList.innerHTML=""
      if(items.length === 0){
        menuList.innerHTML= `<h2  class="not-found-text"> item Doesnt exist</h2>`
    }
    items.map((items)=>{
        console.log(items);


        const menu =`

    <div class= "menu-item">
    <img src= "${items.strMealThumb}"  alt="${items.strMeal}"  class="menu-img" />
    <h3> ${items.strMeal}</h3>
    </div>
   
        `

        menuList.innerHTML +=menu
        
    })
    

}



function searchInputByName(){
    const searchNameText= searchInput.value.toLowerCase().trim();
      
    const filterNames= menuItem.filter((item) =>{
     const machItem =item.strMeal.toLowerCase().includes(searchNameText);
     return machItem;
    })
   displayMenuitems(filterNames)
    
}



// function create categories


   const  categoriesButton= (categories)=>{
    categories.map((cate) =>{
        const Button = `

        <button type= "button"  data-category='${cate}'   class="filter-btn"   onclick='filterCategory(this)'>${cate}</button>
        `;
        buttonsContainer.innerHTML += Button
    })
}


const filterCategory=(btn)=>{
    const category= btn.dataset.category
      
    const filterItem=  menuItem.filter((item)=>{
        const machItems= item.strCategory.toLowerCase()===category.toLowerCase()
        return  machItems
    })
    searchInput.value=''
    displayMenuitems(filterItem)

    if(category === "all")
        displayMenuitems(menuItem)
    
}

featchMenuItem();

