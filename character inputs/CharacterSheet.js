(() => {
    const storageKey = "dndCharacter";

    function load() {
        const savedCharacter = localStorage.getItem(storageKey);
        return savedCharacter ? JSON.parse(savedCharacter) : {};
    }

    function save(updates) {
        const character = { ...load(), ...updates };
        localStorage.setItem(storageKey, JSON.stringify(character));
        return character;
    }

    function render() {
        const app = document.getElementById("app");
        if (!app) return;

        const character = load();
        app.replaceChildren();

        const sheet = document.createElement("section");
        sheet.id = "character-sheet";

        const heading = document.createElement("h1");
        heading.textContent = "Character Sheet";
        sheet.appendChild(heading);

        const details = [
            ["Name", character.characterName],
            ["Alignment", character.alignment],
            ["Class", character.className],
            ["Subclass", character.subclass],
            ["Level", character.level],
            ["Species", character.race],
            ["Subrace", character.subrace],
            ["Background", character.background],
        ];

        details.forEach(([label, value]) => {
            if (!value) return;

            const detail = document.createElement("p");
            detail.textContent = `${label}: ${value}`;
            sheet.appendChild(detail);
        });

        if (character.abilityScores) {
            const abilityHeading = document.createElement("h2");
            abilityHeading.textContent = "Ability Scores";
            sheet.appendChild(abilityHeading);

            const abilities = document.createElement("ul");
            Object.entries(character.abilityScores).forEach(([name, score]) => {
                if (score === "") return;

                const ability = document.createElement("li");
                const label = name.charAt(0).toUpperCase() + name.slice(1);
                ability.textContent = `${label}: ${score}`;
                abilities.appendChild(ability);
            });
            sheet.appendChild(abilities);
        }

        app.appendChild(sheet);
    }

    window.CharacterSheet = { load, save };
    render();
})();
