// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDG5SrzD3mSppMr7wjAUZRf2U8c2xMC-Yc",
  authDomain: "portfolio-e1a55.firebaseapp.com",
  projectId: "portfolio-e1a55",
  storageBucket: "portfolio-e1a55.firebasestorage.app",
  messagingSenderId: "199287483448",
  appId: "1:199287483448:web:a8225e0ce8963c62850acd",
  measurementId: "G-1JSZE5KZ9G"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const analytics = firebase.analytics();

async function loadData() {
    try
    {
        const querySnapshot = await db.collection("Projects").get();
        querySnapshot.forEach((doc) => {
            console.log(`${doc.id} =>`, doc.data());
        });
    }
    catch(error)
    {
        console.error("Error loading projects: " + error);
    }
}

loadData();

function runAnimation(targets, animationName, interval, onEndCallback) {
    let startTime = null;
    let currentItem = 0;

    function animate(timestamp) {
        if (!startTime) startTime = timestamp;
        let elapsedTime = timestamp - startTime;

        if (elapsedTime > currentItem * interval) {
            if (currentItem < targets.length) {
                const item = targets[currentItem];
                item.classList.add(animationName);
                item.classList.remove("hidden");

                // Attach a listener to the last item in the sequence to call the final callback.
                if (currentItem === targets.length - 1 && typeof onEndCallback === 'function') {
                    item.addEventListener("animationend", function handleAnimationEnd() {
                        onEndCallback();
                        this.removeEventListener("animationend", handleAnimationEnd);
                    }, { once: true });
                }

                // Call a dedicated function to handle specific animation-end logic.
                // This keeps runAnimation clean.
                handleSpecificAnimationEnd(item, animationName);

                currentItem++;
            }
        }
        
        if (currentItem < targets.length) {
            requestAnimationFrame(animate);
        }
    }
    requestAnimationFrame(animate);
}

function handleSpecificAnimationEnd(item, animationName) {
    if (animationName === "slide-in-from-left" && item instanceof HTMLDivElement) {
        item.addEventListener("animationend", function() {
            const input = this.querySelector("input");
            if (input) {
                input.checked = !input.checked;
            }
        }, { once: true });
    } else if (animationName === "slide-in-from-right" && item instanceof HTMLDivElement) {
        item.addEventListener("animationend", function() {
            this.querySelectorAll(".pop-target").forEach(function(element) {
                const randomNumber = Math.floor(Math.random() * 10) * 50 + 1;
                setTimeout(() => {
                    element.classList.remove("hidden");
                    element.classList.add("pop");
                }, randomNumber);
            });
        }, { once: true });
    }
}

let isAnimating = false;

// The onEndCallback function should be declared outside to be accessible
const onEndCallback = () => {
    isAnimating = false;
};

const projectToModifierMapping = {
    "project-item" : "All",
    "webapp-project" : "WebDev",
    "robocv-project" : "Robotics & CV",
    "mlai-project" : "ML & AI",
    "gamedev-project" : "GameDev",
    "uiux-project" : "UI/UX",
    "y2025-project" : "2025",
    "y2024-project" : "2024"
}

function handleSort(targetClass) {
    if (isAnimating) {
        console.log("Locked sorry buddy");
        return; // Exit the function if an animation is already running.
    }
    
    let modifierInitial = document.querySelector("#modifier-initial");
    let modifierNext = document.querySelector("#modifier-next");
    
    if(modifierInitial.textContent == projectToModifierMapping[targetClass]){//check if a new page was requested
        targetClass = "project-item"
    }
    
    const visibleProjects = document.querySelectorAll(".project-item:not(.hidden)");
    const allProjects = document.querySelectorAll(".project-item");
    const projectsToShow = document.querySelectorAll("." + targetClass);
    

    modifierNext.textContent = projectToModifierMapping[targetClass];

    //clear classes
    modifierInitial.classList.remove("slide-in-and-fade");
    modifierNext.classList.remove("slide-out-and-fade");

    //add classes
    modifierNext.classList.add("slide-in-and-fade");
    modifierInitial.classList.add("slide-out-and-fade");

    modifierInitial.id = "modifier-next";
    modifierNext.id = "modifier-initial";


    setTimeout(() => {
        isAnimating = true; // Lock the function once, at the start.

        if (visibleProjects.length > 0) {
            visibleProjects.forEach(project => {
                project.classList.add("slide-out");
                project.classList.remove("slide-in-from-right");
            });

            const lastVisibleProject = visibleProjects[visibleProjects.length - 1];
            lastVisibleProject.addEventListener("animationend", function handleAnimationEnd(event) {
                if (event.animationName === "slide-out") {
                    allProjects.forEach(project => {
                        project.classList.remove("slide-out");
                        project.classList.add("hidden");
                    });
                    
                    // --- THIS IS THE CRUCIAL CHANGE ---
                    // We are now passing the onEndCallback to this runAnimation call.
                    runAnimation(projectsToShow, "slide-in-from-right", 200, onEndCallback);
                }
                this.removeEventListener("animationend", handleAnimationEnd);
            }, { once: true });
        } else {
            // If no projects are visible, slide in the new ones and pass the callback.
            runAnimation(projectsToShow, "slide-in-from-right", 200, onEndCallback);
        }
    }, 10); 
}

// A simpler function to add hover effects
function addHoverEffects(element) {
    element.addEventListener('mouseover', function() {
        this.classList.add("text-gray-500", "cursor-pointer");
    });
    element.addEventListener('mouseout', function() {
        this.classList.remove("text-gray-500", "cursor-pointer");
    });
}

// ---
// Event Listeners for the individual prefixes
// ---
function applyPrefixOnClicks(){
    const prefixMappings = {
        webapp: { list: document.querySelectorAll('.webapp-prefix'), type: 'webapp-project' },
        robocv: { list: document.querySelectorAll('.robocv-prefix'), type: 'robocv-project' },
        mlai: { list: document.querySelectorAll('.mlai-prefix'), type: 'mlai-project' },
        gamedev: { list: document.querySelectorAll('.gamedev-prefix'), type: 'gamedev-project' },
        uiux: { list: document.querySelectorAll('.uiux-prefix'), type: 'uiux-project' },
        y2025: { list: document.querySelectorAll('.y2025-prefix'), type: 'y2025-project' },
        y2024: { list: document.querySelectorAll('.y2024-prefix'), type: 'y2024-project' }
    };

    Object.values(prefixMappings).forEach(mapping => {
        mapping.list.forEach(prefix => {
            addHoverEffects(prefix);
            prefix.addEventListener('click', () => handleSort(mapping.type));
        });
    });
}

function constructIndexItem(categoryObj, i, projects){
    const category = categoryObj.title;
    const prefix = categoryObj.prefix;
    const directoryString= categoryObj.directoryString;
    const projectClass = categoryObj.projectClass;

    let projectsListHTMLStrings = []

    for(project of projects){
        if(project.cardClasses.includes(projectClass)){
            projectsListHTMLStrings.push(
                `
                    <h2 class="${prefix}-prefix font-semibold text-md text-gray">${directoryString}</h2>
                    <h3 class="underline text-md" ><a href="#${project.projectID}">${project.projectName}</a></h3>
                `
            );
        }
    }
    
    const projectsListHTMLString = projectsListHTMLStrings.join('');

    let indexHTML = `
        <div class="collapse collapse-plus bg-base-100 slide-in-from-left-target hidden">
            <input type="checkbox" name="my-accordion-${i}"/>
            <div class="px-0 collapse-title font-semibold">${category}</div>
            <div class="px-0 collapse-content text-sm">
                <div class="grid grid-cols-[20%_1fr] gap-3 ml-2">
                    ${projectsListHTMLString}
                </div>
            </div>
        </div>
    `
    return indexHTML;
}

let globalCarouselItemIndex = 1;
let globalCarouselButtonIndex = 1;

function constructProjectImageDisplay(project){
    let projectImageDisplayHTML = "";
    
    if(project.hasImage){
        if(project.imageURLS.length == 1){
            projectImageDisplayHTML = `
                <div class="rounded-md project-image-preview">
                    <img class="w-[95%] h-auto mx-auto bg-cover bg-center ${project.hasImage && project.imageURLS.length == 1 ? "py-[2.5%]" : ""} "
                        src="${project.hasImage ? project.imageURLS[0] : ""}">
                    </img>
                </div>
            `;
        }
        else {
            projectImageDisplayHTML = `
                <div class="relative w-[95%] mx-auto aspect-video">
                    <div class="carousel absolute top-0 left-0 w-full h-full overflow-hidden project-image-preview">
            `;
            for(let i = 0; i < project.imageURLS.length; i++){
                projectImageDisplayHTML += 
                `<div id="item${globalCarouselItemIndex}" class="carousel-item w-full h-full">
                    <img
                    src="${project.imageURLS[i]}"
                    class="w-full h-full object-cover" />
                </div>`;
                globalCarouselItemIndex++;
            }

            projectImageDisplayHTML += `</div></div>`;
            projectImageDisplayHTML += `<div class="flex w-full justify-center gap-2 py-2">`;
            
            for(let i = 0; i < project.imageURLS.length; i++){
                projectImageDisplayHTML += `
                <a href="#item${globalCarouselButtonIndex}" 
                   class="btn btn-xs carousel-item-link" 
                >${i+1}</a>
                `;
                globalCarouselButtonIndex ++;
            }
            
            projectImageDisplayHTML += `</div>`;
        }
    }
    return projectImageDisplayHTML
}

function constructProject(project){
    cardClassesString = "";
    categoryBadgesString = "";
    toolsBadgesString = "";
    dropdownString = "";

    for(cardClass of project.cardClasses){
        cardClassesString += cardClass + " ";
    }
    for(badge of project.categoryBadges){
        categoryBadgesString += `
            <div class="whitespace-nowrap badge badge-secondary h-auto bg-[${badge.color}] border-[${badge.color}] pop-target hidden">${badge.label}</div> 
        `
    }
    for(badge of project.toolsBadges){
        toolsBadgesString += `
            <div class="badge badge-outline">${badge}</div>
        `
    }


    if(project.hasGithub || project.hasDemo){ //if it has either github or demo 
        dropdownString += `
        <div class="dropdown">
            <div tabindex="0" role="button" class="flex flex-col items-start justify-center">
                <h2 class="font-bold card-title-text text-xl hover:underline cursor-pointer">${project.projectName}</h2>
            </div>
            <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
        
        `
        if(project.hasGithub && !project.hasDemo){ //if it has github and no demo 
            dropdownString += `<li><a href="${project.github}" target="_blank" rel="noopener noreferrer">Github</a></li>`
        }
        
        else if(project.hasDemo && !project.hasGithub){ //if it just has the demo 
            dropdownString += `<li><a href="${project.demoLink}" target="_blank" rel="noopener noreferrer">Demo</a></li>`
        }   
        else if(project.hasDemo && project.hasGithub){ //if it has both 
            dropdownString += `
                <li><a href="${project.github}" target="_blank" rel="noopener noreferrer">Github</a></li>
                <li><a href="${project.demoLink}" target="_blank" rel="noopener noreferrer">Demo</a></li>
            `
        }

        dropdownString += `</ul></div>`
    }
    else{
        dropdownString += `<h2 class="font-bold card-title-text text-xl hover:underline cursor-pointer no-links">${project.projectName}</h2>`
    }


    projectHTML = 
        `<div class="card-body ${cardClassesString} py-0 mb-[5vw] flex-none project-item hidden">
            <div id="${project.projectID}" class="card-title">
                ${dropdownString}
                ${categoryBadgesString}
            </div>
            <h3 class="text-sm text-gray-400 font-semibold">${project.yearPrefix}</h3>
            ${constructProjectImageDisplay(project)}
            <p class="flex-none">
                ${project.description}
            </p>
            <div class="card-actions justify-end">
                ${toolsBadgesString}
            </div>
        </div>`

    document.querySelector('#toasts').innerHTML += `
        <div id="${project.projectID}-toast" class="toast alert w-fit bg-[#fcba03] opacity-[95%]">
            <span>Sorry!<strong> ${project.projectName}</strong> has no available demo or GitHub!</span>
        </div>
    `

    return projectHTML;
}


function showToast(toast) {    
    if(toast.classList.contains('spam-flag') && !toast.classList.contains('angry')){
        toast.classList.add('angry')
    }

    toast.classList.add('is-visible')

    toast.classList.add("spam-flag");
    
    setTimeout(() => {
        toast.classList.remove("spam-flag");
        toast.classList.remove("angry");
        toast.classList.remove('is-visible')
    }, 2500);
}

async function fetchJSON(filename){
    try {
        const response = await fetch(`./data/json/${filename}.json`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log(data)

        return data; 
    } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
        return null; 
    }
}

function linkCarouselItems() {
    document.querySelectorAll('.carousel-item-link').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Prevents the default vertical scroll
            
            // Get the ID from the href, e.g., "#item1"
            const targetId = link.getAttribute('href');
            
            // Get the element to scroll to
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'nearest',
                    block: 'nearest'
                });
            }
        });
    });
}

function linkModals(){
    document.querySelectorAll(".card-title-text").forEach((title)=>{
        if(!title.classList.contains('no-links')){
            title.addEventListener('click', ()=>{
                document.querySelector(`modal-${id}`).showModal();
            });
        }
    });
}

function linkAlerts(){
    document.querySelectorAll('.no-links').forEach((title)=>{
        title.addEventListener('click', function(){
            let toast = document.querySelector(`#${title.parentElement.id}-toast`)
            showToast(toast);
        });
        console.log(`${title} linked.`)
    });
}

var popTargets = document.querySelectorAll(".pop-target");
var byTechnologyButton = document.querySelector("#by-technology").querySelector("span");
var byYearButton= document.querySelector("#by-year").querySelector("span");
const projectsDisplayHTMLStub = `
    <div id="project-display-title-div" class="flex justify-end mr-8 mb-8 space-x-4 slide-in-from-top-target hidden">
        <h1 id="modifier-initial" class="text-5xl font-bold">All</h1>
        <h1 id="modifier-next" class="text-5xl font-bold slide-out-and-fade"></h1>
        <h1 class="text-5xl font-bold">Projects</h1>
    </div>
    `
const byTechnologyProjectIndexHTMLStub = `
    <span class="flex items-end justify-start slide-in-from-left-target hidden hover:opacity-50 ">
        <h2 class="text-3xl font-semibold p-0">B</h2>
        <h2 class="text-2xl font-semibold p-0">Y</h2>
        <div class="px-1"></div>
        <h2 class="text-3xl font-semibold p-0">T</h2>
        <h2 class="text-2xl font-semibold p-0">ECHNOLOGY</h2>
    </span>
`
const byYearProjectIndexHTMLStub = `
    <span class="flex items-end justify-start slide-in-from-left-target hidden hover:opacity-50 ">
        <h2 class="text-3xl font-semibold p-0">B</h2>
        <h2 class="text-2xl font-semibold p-0">Y</h2>
        <div class="px-1"></div>
        <h2 class="text-3xl font-semibold p-0">Y</h2>
        <h2 class="text-2xl font-semibold p-0">EAR</h2>
    </span>
`

// async function loadPage() {
//     const dataJSON = await fetchJSON('data');

//     if (dataJSON && dataJSON.projects && dataJSON.technologyCategories && dataJSON.yearCategories) {       
//         const projectDisplayDiv = document.querySelector("#project-display");
//         const byTechnologyProjectIndexSection = document.querySelector("#by-technology");
//         const byYearProjectIndexSection = document.querySelector("#by-year");
//         let projectsHTMLStrings = [];
//         let byTechnologyIndexHTMLStrings = [];
//         let byYearIndexHTMLStrings = [];

//         dataJSON.projects.forEach((project)=>{
//             projectsHTMLStrings.push(constructProject(project));
//         });

//         technologyCategories = dataJSON.technologyCategories
//         technologyCategoryKeys = Object.keys(technologyCategories);
        
//         yearCategories = dataJSON.yearCategories
//         yearCategoryKeys = Object.keys(yearCategories);

//         let i = 1;

//         technologyCategoryKeys.forEach((key)=>{
//             byTechnologyIndexHTMLStrings.push(constructIndexItem(technologyCategories[key], i, dataJSON.projects));
//             i++;
//         })
        
//         yearCategoryKeys.forEach((key)=>{
//             byYearIndexHTMLStrings.push(constructIndexItem(yearCategories[key], i, dataJSON.projects));
//             i++;
//         })


//         projectDisplayDiv.innerHTML = projectsDisplayHTMLStub + projectsHTMLStrings.join('');
//         byTechnologyProjectIndexSection.innerHTML = byTechnologyProjectIndexHTMLStub + byTechnologyIndexHTMLStrings.join('');
//         byYearProjectIndexSection.innerHTML = byYearProjectIndexHTMLStub + byYearIndexHTMLStrings.join('');

        
//         setTimeout(() => {
//             const slideInFromLeftTargets = document.querySelectorAll(".slide-in-from-left-target");
//             const slideInFromRightTargets = document.querySelectorAll(".project-item");
//             const slideInFromTopTargets = document.querySelectorAll(".slide-in-from-top-target");
            
//             popTargets = document.querySelectorAll(".pop-target");
//             byTechnologyButton = document.querySelector("#by-technology").querySelector("span");
//             byYearButton = document.querySelector("#by-year").querySelector("span");
            
//             runAnimation(slideInFromLeftTargets, "slide-in-from-left", 100);
//             runAnimation(slideInFromRightTargets, "slide-in-from-right", 200);
//             runAnimation(slideInFromTopTargets, "slide-in-from-top", 100);
//             applyPrefixOnClicks();
//             linkCarouselItems();
//             linkModals();
//             linkAlerts();
//         }, 0);

//     } 
//     else{
//         console.error("Data is missing or invalid.");
//     }
// }

async function loadPage() {
    try {
    const querySnapshot = await db.collection("Projects").orderBy("order", "asc").get();
        
        const projects = [];
        querySnapshot.forEach((doc) => {
            projects.push({ projectID: doc.id, ...doc.data() });
        });

        const configData = await fetchJSON('data');
        
        if (projects.length > 0 && configData) {       
            const projectDisplayDiv = document.querySelector("#project-display");
            const byTechnologyProjectIndexSection = document.querySelector("#by-technology");
            const byYearProjectIndexSection = document.querySelector("#by-year");
            
            let projectsHTMLStrings = [];
            let byTechnologyIndexHTMLStrings = [];
            let byYearIndexHTMLStrings = [];

            projects.forEach((project) => {
                projectsHTMLStrings.push(constructProject(project));
            });

            const { technologyCategories, yearCategories } = configData;
            let i = 1;

            Object.keys(technologyCategories).forEach((key) => {
                byTechnologyIndexHTMLStrings.push(constructIndexItem(technologyCategories[key], i, projects));
                i++;
            });
            
            Object.keys(yearCategories).forEach((key) => {
                byYearIndexHTMLStrings.push(constructIndexItem(yearCategories[key], i, projects));
                i++;
            });

            projectDisplayDiv.innerHTML = projectsDisplayHTMLStub + projectsHTMLStrings.join('');
            byTechnologyProjectIndexSection.innerHTML = byTechnologyProjectIndexHTMLStub + byTechnologyIndexHTMLStrings.join('');
            byYearProjectIndexSection.innerHTML = byYearProjectIndexHTMLStub + byYearIndexHTMLStrings.join('');

            setTimeout(() => {
                const slideInFromLeftTargets = document.querySelectorAll(".slide-in-from-left-target");
                const slideInFromRightTargets = document.querySelectorAll(".project-item");
                const slideInFromTopTargets = document.querySelectorAll(".slide-in-from-top-target");
                
                runAnimation(slideInFromLeftTargets, "slide-in-from-left", 100);
                runAnimation(slideInFromRightTargets, "slide-in-from-right", 200);
                runAnimation(slideInFromTopTargets, "slide-in-from-top", 100);
                
                applyPrefixOnClicks();
                linkCarouselItems();
                linkModals();
                linkAlerts();
            }, 0);
        }
    } catch (error) {
        console.error("Firebase load failed:", error);
    }
}


loadPage();