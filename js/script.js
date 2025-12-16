const requestURLs = ['data/data.json', 'data/UCLtitle.json','data/FAcup.json']; // http://api.football-data.org/v4/matches

for (let i = 0; i < requestURLs.length; i++) {
    const requestURL = requestURLs[i];
    const request = new XMLHttpRequest();
    request.open('GET', requestURL);
    request.responseType = 'json';
    request.send();
    request.onload = () => processData(request, i);
}

function processData(request, index) {
    populateProjectsCardGrid(request.response, index);
}

function populateProjectsCardGrid(projects, index) {
    const projectCardGrid = document.querySelector('.project-cards-grid-' + index);

    if (projects.length > 0) {
        projects.forEach(project => {

            const projectDiv = createElement('details', projectCardGrid);
            const titleH1 = createElement('summary', projectDiv);
            titleH1.textContent = project.jahr;
            
            const clientH2 = createElement('p', projectDiv);
            clientH2.textContent = project.info;

            const clientH3 = createElement('p', projectDiv);
            clientH3.textContent = project.tabelle;
            
            const summaryDiv = createElement('div', projectDiv, 'project-summary');
            
            const summaryPara = createElement('p', summaryDiv);
            summaryPara.textContent = project.summary;
            
            if (project.technologystack !== undefined && project.technologystack.length > 0) {
                const technologyDiv = createElement('div', projectDiv, 'project-technology');
                const technologyUL = createElement('ul', technologyDiv);
                project.technologystack.forEach(item => {
                    const itemLI = createElement('li', technologyUL);
                    itemLI.textContent = item;
                });
            }
        });
    }
}

function createElement(type, parent, classList) {
    const element = document.createElement(type);
    if (classList !== undefined) {
        typeof classList === 'Array' && classList.length > 0 ? element.classList.add(...classList) : (element.className = classList);
    }
    parent.append(element);
    return element;
}