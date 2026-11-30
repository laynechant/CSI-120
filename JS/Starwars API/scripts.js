
async function getPerson(personsNumber) {
    
    try
    {
        const req = new Request(`https://swapi.info/api/people/${personsNumber}`);
        const res = await fetch(req);

        if(!res.ok)
        {
            throw new Error("fetch request failed");
        }

        const person = await res.json();

       console.log({name: person.name, url: person.url});
       createCard(person.name, person.height, person.birth_year, person.eye_color);
    
        
        
    }
    catch (error)
    {
        console.error("Error fetching api", error);
        const message = document.createElement("div");
        message.textContent = "We couldn't connect to the api try again soon!";

        document.body.appendChild(message);
    }
}



function createCard(name, height, birth_year, eye_color)
{
    const flexBoxContainer = document.getElementById("flexboxLayout");

    const card = document.createElement("div");
    card.className = "card";

    const characterName = document.createElement("h1");
    characterName.textContent = name;

    const characterHeight = document.createElement("div");
    characterHeight.textContent = height;

    const characterBirthYear = document.createElement("div");
    characterBirthYear.textContent = birth_year;

    const eyeColor = document.createElement("div");
    eyeColor.textContent = eye_color;

    flexBoxContainer.appendChild(card);
    card.appendChild(characterName);

    const heightTitle = document.createElement("h3");
    heightTitle.textContent = "Height";
    card.appendChild(heightTitle);
    card.appendChild(characterHeight);

    const birthYearTitle = document.createElement("h3");
    birthYearTitle.textContent = "BirthYear";
    card.appendChild(birthYearTitle);

    card.appendChild(characterBirthYear);

    const eyeColorTitle = document.createElement("h3");
    eyeColorTitle.textContent = "Eye Color";
    card.appendChild(eyeColorTitle);

    card.appendChild(eyeColor);
}

async function init() {
    await getPerson(1);
    await getPerson(2);
}

init();