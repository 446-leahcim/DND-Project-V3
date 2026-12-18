const raceSelect = document.getElementById("RaceSelect");
const subraceSelect = document.getElementById("SubraceSelect");

const RACE_DATA = [
    {
  name: "Human",

  subraces: [
    {
      name: "Standard Human",
      source: "Player's Handbook",
      abilityScoreIncrease: {
        all: 1
      },
      traits: [
        {
          name: "Age",
          description: "Humans reach adulthood in their late teens and live less than a century."
        },
        {
          name: "Alignment",
          description: "Humans tend toward no particular alignment."
        },
        {
          name: "Size",
          description: "Medium"
        },
        {
          name: "Speed",
          description: "30 feet"
        },
        {
          name: "Languages",
          description: "Common and one extra language of your choice."
        }
      ]
    },

    {
      name: "Variant Human",
      source: "Player's Handbook",
      abilityScoreIncrease: {
        choose: 2,
        amount: 1
      },
      traits: [
        {
          name: "Skills",
          description: "Gain proficiency in one skill of your choice."
        },
        {
          name: "Feat",
          description: "Gain one feat of your choice."
        }
      ]
    },

    // Eberron: Rising from the Last War

    {
      name: "Mark of Finding",
      source: "Eberron: Rising from the Last War",
      abilityScoreIncrease: {
        Wisdom: 2,
        Constitution: 1
      },
      traits: [
        {
          name: "Darkvision",
          description: "See in dim light within 60 feet as if it were bright light, and darkness as if it were dim light."
        },
        {
          name: "Hunter's Intuition",
          description: "Add a d4 to Wisdom (Perception) or Wisdom (Survival) checks."
        },
        {
          name: "Finder's Magic",
          description: "Cast Hunter's Mark. Starting at level 3, you can also cast Locate Object. Each spell can be cast once per long rest."
        }
      ],
      languages: ["Common", "Goblin"],
      spells: {
        1: ["Faerie Fire", "Longstrider"],
        2: ["Locate Animals or Plants", "Locate Object"],
        3: ["Clairvoyance", "Speak With Plants"],
        4: ["Divination", "Locate Creature"],
        5: ["Commune With Nature"]
      }
    },

    {
      name: "Mark of Handling",
      source: "Eberron: Rising from the Last War",
      abilityScoreIncrease: {
        Wisdom: 2,
        choose: 1
      },
      traits: [
        {
          name: "Wild Intuition",
          description: "Add a d4 to Wisdom (Animal Handling) or Intelligence (Nature) checks."
        },
        {
          name: "Primal Connection",
          description: "Cast Animal Friendship and Speak With Animals once each per long rest."
        },
        {
          name: "The Bigger They Are",
          description: "Starting at level 3, Animal Friendship and Speak With Animals can target Beasts or Monstrosities with Intelligence 3 or lower."
        }
      ],
      spells: {
        1: ["Animal Friendship", "Speak With Animals"],
        2: ["Beast Sense", "Calm Emotions"],
        3: ["Beacon of Hope", "Conjure Animals"],
        4: ["Aura of Life", "Dominate Beast"],
        5: ["Awaken"]
      }
    },

    {
      name: "Mark of Making",
      source: "Eberron: Rising from the Last War",
      abilityScoreIncrease: {
        Intelligence: 2,
        choose: 1
      },
      traits: [
        {
          name: "Artisan's Intuition",
          description: "Add a d4 to Intelligence (Arcana) checks or ability checks involving Artisan's Tools."
        },
        {
          name: "Artisan's Gift",
          description: "Gain proficiency in one type of Artisan's Tools of your choice."
        },
        {
          name: "Spellsmith",
          description: "Learn the Mending cantrip and cast Magic Weapon once per long rest. The spell lasts 1 hour and requires no concentration."
        }
      ],
      spells: {
        1: ["Identify", "Tenser's Floating Disk"],
        2: ["Continual Flame", "Magic Weapon"],
        3: ["Conjure Barrage", "Elemental Weapon"],
        4: ["Fabricate", "Stone Shape"],
        5: ["Creation"]
      }
    },

    {
      name: "Mark of Passage",
      source: "Eberron: Rising from the Last War",
      abilityScoreIncrease: {
        Dexterity: 2,
        choose: 1
      },
      traits: [
        {
          name: "Courier's Speed",
          description: "Your base walking speed increases to 35 feet."
        },
        {
          name: "Intuitive Motion",
          description: "Add a d4 to Dexterity (Acrobatics) checks or ability checks involving Land Vehicles."
        },
        {
          name: "Magical Passage",
          description: "Cast Misty Step once per long rest."
        }
      ],
      spells: {
        1: ["Expeditious Retreat", "Jump"],
        2: ["Misty Step", "Pass Without Trace"],
        3: ["Blink", "Phantom Steed"],
        4: ["Dimension Door", "Freedom of Movement"],
        5: ["Teleportation Circle"]
      }
    },

    {
      name: "Mark of Sentinel",
      source: "Eberron: Rising from the Last War",
      abilityScoreIncrease: {
        Constitution: 2,
        Wisdom: 1
      },
      traits: [
        {
          name: "Sentinel's Intuition",
          description: "Add a d4 to Wisdom (Insight) or Wisdom (Perception) checks."
        },
        {
          name: "Guardian's Shield",
          description: "Cast Shield once per long rest."
        },
        {
          name: "Vigilant Guardian",
          description: "Use your reaction to swap places with a creature within 5 feet that is hit by an attack. You take the attack instead. Once per long rest."
        }
      ],
      spells: {
        1: ["Compelled Duel", "Shield of Faith"],
        2: ["Warding Bond", "Zone of Truth"],
        3: ["Counterspell", "Protection From Energy"],
        4: ["Death Ward", "Guardian of Faith"],
        5: ["Bigby's Hand"]
      }
    },

    // Plane Shift: Dominaria

    {
      name: "Keldon",
      source: "Plane Shift: Dominaria",
      abilityScoreIncrease: {
        Strength: 2,
        Constitution: 1
      },
      traits: [
        {
          name: "Age",
          description: "Reach adulthood in your late teens and live less than a century."
        },
        {
          name: "Alignment",
          description: "Keldons tend toward chaotic alignments."
        },
        {
          name: "Size",
          description: "Medium"
        },
        {
          name: "Speed",
          description: "30 feet"
        },
        {
          name: "Languages",
          description: "Common and Keldon."
        },
        {
          name: "Natural Athlete",
          description: "Gain proficiency in Athletics."
        },
        {
          name: "Keldon Resilience",
          description: "Gain proficiency in Strength saving throws."
        },
        {
          name: "Icehaven Born",
          description: "Naturally adapted to cold climates."
        }
      ]
    },

    // Plane Shift: Innistrad

    {
      name: "Gavony",
      source: "Plane Shift: Innistrad",
      province: "Gavony",
      abilityScoreIncrease: {
        all: 1
      },
      traits: []
    },

    {
      name: "Kessig",
      source: "Plane Shift: Innistrad",
      province: "Kessig",
      abilityScoreIncrease: {
        Dexterity: 1,
        Wisdom: 1
      },
      traits: [
        {
          name: "Forest Folk",
          description: "Gain proficiency in Survival."
        },
        {
          name: "Fleet of Foot",
          description: "Your base walking speed increases to 40 feet."
        },
        {
          name: "Sure-Footed",
          description: "Difficult terrain doesn't cost extra movement when you Dash."
        },
        {
          name: "Spring Attack",
          description: "After making a melee attack against a creature, you don't provoke opportunity attacks from that creature for the rest of your turn."
        }
      ]
    },

    {
      name: "Nephalia",
      source: "Plane Shift: Innistrad",
      province: "Nephalia",
      abilityScoreIncrease: {
        Intelligence: 1,
        Charisma: 1
      },
      traits: [
        {
          name: "Breadth of Knowledge",
          description: "Gain proficiency in any combination of four skills or tools of your choice."
        }
      ]
    },

    {
      name: "Stensia",
      source: "Plane Shift: Innistrad",
      province: "Stensia",
      abilityScoreIncrease: {
        Strength: 1,
        Constitution: 1
      },
      traits: [
        {
          name: "Daunting",
          description: "Gain proficiency in Intimidation."
        },
        {
          name: "Tough",
          description: "Your hit point maximum increases by 2, and increases by 2 every time you gain a level."
        }
      ]
    }
  ]
},
{
  name: "Dwarf",

  subraces: [
    {
      name: "Standard Dwarf",
      source: "Player's Handbook",

      abilityScoreIncrease: {
        Constitution: 2
      },

      traits: [
        {
          name: "Age",
          description: "Dwarves mature at the same rate as humans, but are considered young until age 50. They live about 350 years."
        },
        {
          name: "Alignment",
          description: "Most dwarves are lawful and tend toward good."
        },
        {
          name: "Size",
          description: "Medium. Dwarves stand between 4 and 5 feet tall and average about 150 pounds."
        },
        {
          name: "Speed",
          description: "Your base walking speed is 25 feet. Your speed is not reduced by wearing heavy armor."
        },
        {
          name: "Darkvision",
          description: "You can see in dim light within 60 feet as if it were bright light, and in darkness as if it were dim light. You cannot discern colors in darkness."
        },
        {
          name: "Dwarven Resilience",
          description: "You have advantage on saving throws against poison and resistance against poison damage."
        },
        {
          name: "Dwarven Combat Training",
          description: "You have proficiency with the battleaxe, handaxe, light hammer, and warhammer."
        },
        {
          name: "Tool Proficiency",
          description: "You gain proficiency with one artisan's tool of your choice: smith's tools, brewer's supplies, or mason's tools."
        },
        {
          name: "Stonecunning",
          description: "Whenever you make an Intelligence (History) check related to the origin of stonework, you add double your proficiency bonus to the check."
        },
        {
          name: "Languages",
          description: "You can speak, read, and write Common and Dwarvish."
        }
      ]
    },

    {
      name: "Hill Dwarf",
      source: "Player's Handbook",

      abilityScoreIncrease: {
        Wisdom: +1
      },

      traits: [
        {
          name: "Dwarven Toughness",
          description: "Your hit point maximum increases by 1, and it increases by 1 every time you gain a level."
        }
      ]
    },

    {
      name: "Mountain Dwarf",
      source: "Player's Handbook",

      abilityScoreIncrease: {
        Strength: +2
      },

      traits: [
        {
          name: "Dwarven Armor Training",
          description: "You have proficiency with light and medium armor."
        }
      ]
    },

    {
      name: "Mark of Warding",
      source: "Eberron: Rising from the Last War",

      abilityScoreIncrease: {
        Intelligence: +1
      },

      traits: [
        {
          name: "Warder's Intuition",
          description: "Whenever you make an Intelligence (Investigation) check or an ability check involving Thieves' Tools, you can roll a d4 and add the number rolled to the check."
        },
        {
          name: "Wards and Seals",
          description: "You can cast Alarm and Mage Armor. Starting at level 3, you can also cast Arcane Lock. Each spell can be cast once per long rest. Intelligence is your spellcasting ability for these spells. They require no material components."
        },
        {
          name: "Spells of the Mark",
          description: "If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Warding Spells table are added to your spell list."
        }
      ],

      spells: {
        1: ["Alarm", "Armor of Agathys"],
        2: ["Arcane Lock", "Knock"],
        3: ["Glyph of Warding", "Magic Circle"],
        4: [
          "Leomund's Secret Chest",
          "Mordenkainen's Faithful Hound"
        ],
        5: ["Antilife Shell"]
      }
    },

    {
      name: "Kaladesh Dwarf",
      source: "Plane Shift: Kaladesh",

      abilityScoreIncrease: {
        Constitution: 2,
        Wisdom: 1
      },

      traits: [
        {
          name: "Age",
          description: "Dwarves mature at the same rate as humans, but are considered young until age 50. They live about 350 years."
        },
        {
          name: "Alignment",
          description: "Most dwarves are lawful and tend toward good."
        },
        {
          name: "Size",
          description: "Medium. Dwarves stand around 5 feet tall and average about 150 pounds."
        },
        {
          name: "Speed",
          description: "Your base walking speed is 25 feet. Your speed is not reduced by wearing heavy armor."
        },
        {
          name: "Darkvision",
          description: "You can see in dim light within 60 feet as if it were bright light, and in darkness as if it were dim light. You cannot discern colors in darkness."
        },
        {
          name: "Dwarven Resilience",
          description: "You have advantage on saving throws against poison and resistance against poison damage."
        },
        {
          name: "Dwarven Toughness",
          description: "Your hit point maximum increases by 1, and it increases by 1 every time you gain a level."
        },
        {
          name: "Artisan's Expertise",
          description: "You gain proficiency with two kinds of artisan's tools of your choice. Your proficiency bonus is doubled for ability checks using either proficiency. You also add double your proficiency bonus to Intelligence (History) checks related to architectural construction."
        },
        {
          name: "Languages",
          description: "You can speak, read, and write Common and Dwarvish."
        }
      ]
    }
  ]
},
];

function populateSubraces(race) {
    subraceSelect.replaceChildren(new Option("Choose a subrace", ""));

    race?.subraces.forEach(subrace => {
        subraceSelect.add(new Option(subrace.name, subrace.name));
    });

    subraceSelect.disabled = !race || race.subraces.length === 0;
    renderRaceFeatures();
}

function renderRaceFeatures() {
    const raceFeaturesDisplay = document.getElementById("raceFeatures");
    raceFeaturesDisplay.replaceChildren();

    const selectedRace = RACE_DATA.find(race => race.name === raceSelect.value);
    const selectedSubrace = selectedRace?.subraces.find(
        subrace => subrace.name === subraceSelect.value
    );
    if (!selectedSubrace) return;

    const heading = document.createElement("h3");
    heading.textContent = `${selectedRace.name}: ${selectedSubrace.name}`;
    raceFeaturesDisplay.appendChild(heading);

    if (selectedSubrace.source) {
        const source = document.createElement("p");
        source.textContent = `Source: ${selectedSubrace.source}`;
        raceFeaturesDisplay.appendChild(source);
    }

    const traits = selectedSubrace.traits ?? [];
    if (traits.length > 0) {
        const list = document.createElement("ul");

        traits.forEach(trait => {
            const item = document.createElement("li");
            const name = document.createElement("strong");
            name.textContent = trait.name;
            item.appendChild(name);

            if (trait.description) {
                const description = document.createElement("p");
                description.textContent = trait.description;
                item.appendChild(description);
            }

            list.appendChild(item);
        });

        raceFeaturesDisplay.appendChild(list);
    }
}

RACE_DATA.forEach(race => {
    raceSelect.add(new Option(race.name, race.name));
});

raceSelect.addEventListener("change", function() {
    const selectedRace = RACE_DATA.find(race => race.name === raceSelect.value);
    populateSubraces(selectedRace);
});

subraceSelect.addEventListener("change", renderRaceFeatures);

populateSubraces(undefined);