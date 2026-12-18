const classSelect = document.getElementById("classSelect");
const subclassSelect = document.getElementById("SubclassSelect");
const classFeaturesDisplay = document.getElementById("classFeatures");
const subclassFeaturesDisplay = document.getElementById("subclassFeatures");
const levelInput = document.getElementById("LVLSelect");
const classDataSet = [
    {
    className: "Artificer",
    hitDice: 8,
    primaryAttributes: ["INT", "CON"],
    officialPrimaryAttributes: ["INT"],
    spellAttribute: "INT",
    classOrigin: "Official",
    ruleset: "2024",
    id: "artificer",

    source: {
        book: "Eberron: Forge of the Artificer",
        publicationYear: 2025,
        ruleset: "2024",
        publisher: "Wizards of the Coast",
        url: "https://www.dndbeyond.com/sources/dnd/efota"
    },

    hitPoints: {
        levelOneBase: 8,
        higherLevelFixed: 5,
        constitutionModifierAddedEachLevel: true
    },

    proficiencies: {
        savingThrows: ["CON", "INT"],
        armor: ["Light", "Medium", "Shields"],
        weapons: ["Simple"],
        tools: [
            "Thieves' Tools",
            "Tinker's Tools",
            "One Artisan's Tool"
        ],
        skills: {
            choose: 2,
            options: [
                "Arcana",
                "History",
                "Investigation",
                "Medicine",
                "Nature",
                "Perception",
                "Sleight of Hand"
            ]
        }
    },

    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Studded Leather Armor",
                    "Dagger",
                    "Thieves' Tools",
                    "Tinker's Tools",
                    "Dungeoneer's Pack",
                    "16 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 150
            }
        ],
        note: "Choose one class starting package. Background equipment is separate."
    },

    multiclassing: {
        requirements: {
            INT: 13
        },
        proficienciesGained: [
            "Tinker's Tools",
            "One Artificer skill",
            "Light armor",
            "Medium armor",
            "Shields"
        ],
        spellSlotContribution: "Half class levels, rounded up",
        note: "You must satisfy the requirements of both your current class and the class you are multiclassing into."
    },

    spellcasting: {
        spellSaveDC: "8 + proficiencyBonus + spellAttributeModifier",
        spellAttackBonus: "proficiencyBonus + spellAttributeModifier",
        bonusSpellsNote: "Always-prepared spells granted by subclass features do not count against your prepared spell limit."
    },

    spellSlots: {
        castingType: "half",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] }
        ]
    },

    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            plansKnown: 0,
            replicatedItems: 0,
            cantrips: 2,
            preparedSpells: 2,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            plansKnown: 4,
            replicatedItems: 2,
            cantrips: 2,
            preparedSpells: 3,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            plansKnown: 4,
            replicatedItems: 2,
            cantrips: 2,
            preparedSpells: 4,
            attunementLimit: 3,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            plansKnown: 4,
            replicatedItems: 2,
            cantrips: 2,
            preparedSpells: 5,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            plansKnown: 4,
            replicatedItems: 2,
            cantrips: 2,
            preparedSpells: 6,
            attunementLimit: 3,
            subclassFeature: true
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            plansKnown: 5,
            replicatedItems: 3,
            cantrips: 2,
            preparedSpells: 6,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            plansKnown: 5,
            replicatedItems: 3,
            cantrips: 2,
            preparedSpells: 7,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            plansKnown: 5,
            replicatedItems: 3,
            cantrips: 2,
            preparedSpells: 7,
            attunementLimit: 3,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            plansKnown: 5,
            replicatedItems: 3,
            cantrips: 2,
            preparedSpells: 9,
            attunementLimit: 3,
            subclassFeature: true
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            plansKnown: 6,
            replicatedItems: 4,
            cantrips: 3,
            preparedSpells: 9,
            attunementLimit: 4,
            subclassFeature: false
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            plansKnown: 6,
            replicatedItems: 4,
            cantrips: 3,
            preparedSpells: 10,
            attunementLimit: 4,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            plansKnown: 6,
            replicatedItems: 4,
            cantrips: 3,
            preparedSpells: 10,
            attunementLimit: 4,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            plansKnown: 6,
            replicatedItems: 4,
            cantrips: 3,
            preparedSpells: 11,
            attunementLimit: 4,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            plansKnown: 7,
            replicatedItems: 5,
            cantrips: 4,
            preparedSpells: 11,
            attunementLimit: 5,
            subclassFeature: false
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            plansKnown: 7,
            replicatedItems: 5,
            cantrips: 4,
            preparedSpells: 12,
            attunementLimit: 5,
            subclassFeature: true
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            plansKnown: 7,
            replicatedItems: 5,
            cantrips: 4,
            preparedSpells: 12,
            attunementLimit: 5,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            plansKnown: 7,
            replicatedItems: 5,
            cantrips: 4,
            preparedSpells: 14,
            attunementLimit: 5,
            subclassFeature: false
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            plansKnown: 8,
            replicatedItems: 6,
            cantrips: 4,
            preparedSpells: 14,
            attunementLimit: 6,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            plansKnown: 8,
            replicatedItems: 6,
            cantrips: 4,
            preparedSpells: 15,
            attunementLimit: 6,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            plansKnown: 8,
            replicatedItems: 6,
            cantrips: 4,
            preparedSpells: 15,
            attunementLimit: 6,
            subclassFeature: false
        }
    ],

    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Cast Artificer spells using Intelligence as your spellcasting ability. Recover all expended spell slots after a Long Rest and adjust prepared spells according to the class's spellcasting rules."
                },
                {
                    skillName: "Tinker's Magic",
                    description: "Learn the Mending cantrip. Using Tinker's Tools and a Magic action, create ordinary equipment that lasts until your next Long Rest. Uses are determined by your Intelligence modifier."
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Replicate Magic Item",
                    description: "Learn four magic item replication plans and create up to two magic items after a Long Rest. The number of known plans, available items, and eligible item rarities increases with your Artificer level."
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Artificer Subclass",
                    description: "Select an Artificer specialization. Gain additional subclass abilities at levels 3, 5, 9, and 15."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another feat for which you meet the prerequisites."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: []
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Magic Item Tinker",
                    description: "Manipulate replicated magic items by spending spell slots to restore charges, consuming replicated items to recover spell slots, or replacing a replicated item with another known plan."
                }
            ]
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Flash of Genius",
                    description: "When you or a visible creature within 30 feet fails an ability check or saving throw, use your Reaction to add your Intelligence modifier to the result. Uses are based on your Intelligence modifier and recover after a Long Rest."
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Magic Item Adept",
                    description: "Increase your maximum number of simultaneously attuned magic items to four."
                }
            ]
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Spell-Storing Item",
                    description: "Store an eligible Artificer spell of level 1, 2, or 3 inside an item after a Long Rest. A creature holding the item can produce the spell's effect using your spellcasting ability. The number of uses is twice your Intelligence modifier."
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Advanced Artifice",
                    description: "Increase your attunement limit to five magic items and recover one expended use of Flash of Genius after a Short Rest."
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Magic Item Master",
                    description: "Increase your maximum number of simultaneously attuned magic items to six."
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Gain an Epic Boon feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Soul of Artifice",
                    description: "When you would drop to 0 hit points, destroy replicated Uncommon or Rare magic items and regain 20 hit points per item destroyed. While attuned to at least one magic item, recover all expended Flash of Genius uses after a Short Rest."
                }
            ]
        }
    ],

    subClasses: [
        {
            subClassName: "Alchemist",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Eberron: Forge of the Artificer",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Tools of the Trade",
                            description: "Gain proficiency with Alchemist's Supplies and reduce the time required to craft potions."
                        },
                        {
                            skillName: "Alchemist Spells",
                            description: "Gain additional always-prepared spells focused on healing, chemistry, and magical transformations."
                        },
                        {
                            skillName: "Experimental Elixir",
                            description: "Create two random magical elixirs after a Long Rest. Elixirs provide effects such as healing, increased movement, improved armor class, or flight. Spell slots can be expended to create selected elixir effects."
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Alchemical Savant",
                            description: "Add your Intelligence modifier to one qualifying damage or healing roll when casting a spell through Alchemist's Supplies."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Restorative Reagents",
                            description: "Gain the ability to cast Lesser Restoration without expending spell slots a limited number of times."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Chemical Mastery",
                            description: "Gain resistance to acid and poison damage, immunity to the Poisoned condition, additional force damage once per turn, and a free casting of Tasha's Bubbling Cauldron per Long Rest."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Armorer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Eberron: Forge of the Artificer",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Tools of the Trade",
                            description: "Gain Heavy armor training and proficiency with Smith's Tools. Reduce the time required to craft armor."
                        },
                        {
                            skillName: "Armorer Spells",
                            description: "Gain additional always-prepared spells focused on protection, combat, and magical armor."
                        },
                        {
                            skillName: "Arcane Armor",
                            description: "Transform a suit of armor into magical armor that ignores Strength requirements, can be equipped or removed quickly, and functions as a spellcasting focus."
                        },
                        {
                            skillName: "Armor Model",
                            description: "Select an armor configuration after a Short or Long Rest.",
                            options: [
                                {
                                    name: "Dreadnaught",
                                    description: "Enhances size, melee reach, and forced movement capabilities."
                                },
                                {
                                    name: "Guardian",
                                    description: "Provides thunder-based melee attacks and temporary hit points."
                                },
                                {
                                    name: "Infiltrator",
                                    description: "Provides lightning-based ranged attacks, improved mobility, and stealth capabilities."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Extra Attack",
                            description: "Attack twice instead of once whenever you take the Attack action."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Improved Armorer",
                            description: "Improve the attack and damage capabilities of your armor's specialized weapon and expand your magic item replication options."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Perfected Armor",
                            description: "Enhance your selected armor model with advanced abilities.",
                            options: [
                                {
                                    name: "Dreadnaught",
                                    description: "Further increases size and melee attack reach."
                                },
                                {
                                    name: "Guardian",
                                    description: "Gain additional reaction-based movement and attack capabilities."
                                },
                                {
                                    name: "Infiltrator",
                                    description: "Improve lightning attacks and gain temporary flight capabilities."
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Artillerist",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Eberron: Forge of the Artificer",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Tools of the Trade",
                            description: "Gain proficiency with Martial ranged weapons and Woodcarver's Tools. Reduce the time required to craft magical wands."
                        },
                        {
                            skillName: "Artillerist Spells",
                            description: "Gain additional always-prepared spells focused on ranged combat and area damage."
                        },
                        {
                            skillName: "Eldritch Cannon",
                            description: "Create a Small or Tiny magical cannon that can be activated using a Bonus Action.",
                            options: [
                                {
                                    name: "Flamethrower",
                                    description: "Deals fire damage in a cone-shaped area."
                                },
                                {
                                    name: "Force Ballista",
                                    description: "Makes a ranged magical attack that deals force damage and pushes the target."
                                },
                                {
                                    name: "Protector",
                                    description: "Provides temporary hit points to nearby creatures."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Arcane Firearm",
                            description: "Transform an eligible rod, staff, wand, or Martial ranged weapon into an enhanced spellcasting focus. Add 1d8 to one damage roll of an Artificer spell cast through it."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Explosive Cannon",
                            description: "Increase the effectiveness of your Eldritch Cannon and gain the ability to detonate a damaged cannon to deal force damage."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Fortified Position",
                            description: "Maintain two Eldritch Cannons simultaneously and activate both together. Nearby allied creatures benefit from half cover."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Battle Smith",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Eberron: Forge of the Artificer",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Tools of the Trade",
                            description: "Gain proficiency with Martial weapons and Smith's Tools. Reduce the time required to craft weapons."
                        },
                        {
                            skillName: "Battle Smith Spells",
                            description: "Gain additional always-prepared spells focused on defense, healing, and combat."
                        },
                        {
                            skillName: "Battle Ready",
                            description: "Use your Intelligence modifier instead of Strength or Dexterity for attack and damage rolls made with magical weapons. Proficient weapons can serve as spellcasting focuses."
                        },
                        {
                            skillName: "Steel Defender",
                            description: "Create a magical Construct companion that follows your commands, assists in combat, and can use its Reaction to impose disadvantage on attacks targeting nearby allies."
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Extra Attack",
                            description: "Make two attacks whenever you take the Attack action. You may substitute an eligible attack with a command for your Steel Defender."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Arcane Jolt",
                            description: "When you or your Steel Defender successfully attacks a creature, channel magical energy to inflict additional force damage or restore hit points to a nearby creature."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Improved Defender",
                            description: "Increase the damage and healing provided by Arcane Jolt and enhance the Steel Defender's defensive reaction with retaliatory damage."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Cartographer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Eberron: Forge of the Artificer",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Tools of the Trade",
                            description: "Gain proficiency with Calligrapher's Supplies and Cartographer's Tools. Reduce the time required to create spell scrolls."
                        },
                        {
                            skillName: "Cartographer Spells",
                            description: "Gain additional always-prepared spells focused on exploration, navigation, and teleportation."
                        },
                        {
                            skillName: "Adventurer's Atlas",
                            description: "Create linked magical maps after a Long Rest. Map holders gain initiative benefits, awareness of one another's locations, and improved targeting capabilities."
                        },
                        {
                            skillName: "Mapping Magic",
                            description: "Gain limited free castings of Faerie Fire and the ability to spend movement to teleport to nearby locations or allies carrying linked maps."
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Guided Precision",
                            description: "Gain enhanced concentration protection for Faerie Fire and add your Intelligence modifier to qualifying spell damage rolls."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Ingenious Movement",
                            description: "Enhance Flash of Genius by allowing an additional teleportation of up to 30 feet."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Superior Atlas",
                            description: "Enhance linked magical maps with emergency teleportation capabilities and access to a free daily casting of Find the Path."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Reanimator",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Reanimated Companion",
                            description: "Create an Undead companion capable of absorbing lightning damage, interfering with opportunity attacks, and unleashing a damaging burst when destroyed."
                        },
                        {
                            skillName: "Reanimator Spells",
                            description: "Gain additional always-prepared spells focused on necromancy, healing, and companion enhancement."
                        },
                        {
                            skillName: "Jolt to Life",
                            description: "Enhance Spare the Dying to restore hit points to a creature and damage nearby enemies."
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Strange Modifications",
                            description: "Modify your Reanimated Companion to improve its offensive capabilities or allow it to act as a conduit for your spells."
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Improved Reanimation",
                            description: "Increase the effectiveness of your companion's destructive Death Burst."
                        },
                        {
                            skillName: "Macabre Modifications",
                            description: "Unlock additional companion modifications that improve size, damage, movement, fear effects, and retaliatory capabilities."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Facilitated Revival",
                            description: "Gain enhanced resurrection capabilities and the ability to apply up to three modifications to your companion."
                        },
                        {
                            skillName: "Life Transfer",
                            description: "Transfer remaining hit points from your Reanimated Companion to yourself when endangered."
                        }
                    ]
                }
            ]
        }
    ],

    descriptionStatus: "Mechanical summaries. Verify exact feature limits, spell lists, and subclass option tables against the official sourcebooks."
} , {
    className: "Barbarian",
    hitDice: 12,
    primaryAttributes: ["STR", "CON"],
    officialPrimaryAttributes: ["STR"],
    spellAttribute: null,
    classOrigin: "Official",
    ruleset: "2024",
    id: "barbarian",

    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },

    hitPoints: {
        levelOneBase: 12,
        higherLevelFixed: 7,
        constitutionModifierAddedEachLevel: true
    },

    proficiencies: {
        savingThrows: ["STR", "CON"],
        armor: ["Light", "Medium", "Shields"],
        weapons: ["Simple", "Martial"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Animal Handling",
                "Athletics",
                "Intimidation",
                "Nature",
                "Perception",
                "Survival"
            ]
        }
    },

    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Greataxe",
                    "4 Handaxes",
                    "Explorer's Pack",
                    "15 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 75
            }
        ],
        note: "Choose one class starting package. Background equipment is separate."
    },

    multiclassing: {
        requirements: {
            STR: 13
        },
        proficienciesGained: [
            "Martial weapons",
            "Shields"
        ],
        spellSlotContribution: "None",
        note: "You must satisfy the requirements of both your current class and the class you are multiclassing into."
    },

    spellcasting: null,

    spellSlots: {
        castingType: "none",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: null,
        levels: [
            { levelRequired: 1, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] }
        ]
    },

    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            rageUses: 2,
            rageDamage: 2,
            weaponMastery: 2,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            rageUses: 2,
            rageDamage: 2,
            weaponMastery: 2,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            rageUses: 3,
            rageDamage: 2,
            weaponMastery: 2,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            rageUses: 3,
            rageDamage: 2,
            weaponMastery: 3,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            rageUses: 3,
            rageDamage: 2,
            weaponMastery: 3,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            rageUses: 4,
            rageDamage: 2,
            weaponMastery: 3,
            subclassFeature: true
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            rageUses: 4,
            rageDamage: 2,
            weaponMastery: 3,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            rageUses: 4,
            rageDamage: 2,
            weaponMastery: 3,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            rageUses: 4,
            rageDamage: 3,
            weaponMastery: 3,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            rageUses: 4,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: true
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            rageUses: 4,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            rageUses: 5,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            rageUses: 5,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            rageUses: 5,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: true
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            rageUses: 5,
            rageDamage: 3,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            rageUses: 5,
            rageDamage: 4,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            rageUses: 6,
            rageDamage: 4,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            rageUses: 6,
            rageDamage: 4,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            rageUses: 6,
            rageDamage: 4,
            weaponMastery: 4,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            rageUses: 6,
            rageDamage: 4,
            weaponMastery: 4,
            subclassFeature: false
        }
    ],

    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Rage",
                    description: "Enter Rage as a Bonus Action while not wearing Heavy armor. Gain resistance to bludgeoning, piercing, and slashing damage, advantage on Strength checks and saves, and bonus damage on Strength-based attacks. You cannot cast spells or maintain concentration. Extend Rage through attacks, forcing saving throws, or using a Bonus Action, up to 10 minutes. Recover one use after a Short Rest and all uses after a Long Rest."
                },
                {
                    skillName: "Unarmored Defense",
                    description: "While not wearing armor, calculate your Armor Class as 10 + your Dexterity modifier + your Constitution modifier. You may still use a shield."
                },
                {
                    skillName: "Weapon Mastery",
                    description: "Select mastery properties for two Simple or Martial melee weapon types. You may exchange one selection after completing a Long Rest. Additional weapon masteries become available as you level up."
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Danger Sense",
                    description: "Gain advantage on Dexterity saving throws unless you have the Incapacitated condition."
                },
                {
                    skillName: "Reckless Attack",
                    description: "When making your first attack on your turn, you may choose to attack recklessly. Gain advantage on Strength-based attack rolls until your next turn begins. Attack rolls made against you also gain advantage during this period."
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Barbarian Subclass",
                    description: "Select a Barbarian path. Gain its additional features at levels 3, 6, 10, and 14."
                },
                {
                    skillName: "Primal Knowledge",
                    description: "Gain proficiency in an additional Barbarian skill. While raging, you may use Strength in place of the normal ability for Acrobatics, Intimidation, Perception, Stealth, and Survival checks."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another feat for which you meet the prerequisites."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Extra Attack",
                    description: "Perform two attacks whenever you take the Attack action on your turn."
                },
                {
                    skillName: "Fast Movement",
                    description: "Increase your movement speed by 10 feet while you are not wearing Heavy armor."
                }
            ]
        },
        {
            levelRequired: 6,
            skills: []
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Feral Instinct",
                    description: "Gain advantage when rolling Initiative."
                },
                {
                    skillName: "Instinctive Pounce",
                    description: "Move a distance equal to half your movement speed as part of the Bonus Action used to activate Rage."
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Brutal Strike",
                    description: "After choosing Reckless Attack, give up advantage on one Strength-based attack that does not have disadvantage. If successful, deal an additional 1d10 damage and apply one Brutal Strike effect.",
                    options: [
                        {
                            name: "Forceful Blow",
                            description: "Push the target 15 feet away. You may follow it by moving half your speed without provoking Opportunity Attacks."
                        },
                        {
                            name: "Hamstring Blow",
                            description: "Reduce the target's movement speed by 15 feet until your next turn begins. Multiple Hamstring Blow effects do not stack."
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 10,
            skills: []
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Relentless Rage",
                    description: "If you reach 0 hit points while raging and are not killed outright, attempt a DC 10 Constitution saving throw. On success, your hit points become twice your Barbarian level. Each subsequent attempt increases the DC by 5. Completing a Short or Long Rest resets the DC to 10."
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: [
                {
                    skillName: "Improved Brutal Strike",
                    description: "Unlock two additional Brutal Strike effects.",
                    options: [
                        {
                            name: "Staggering Blow",
                            description: "Give the target disadvantage on its next saving throw and prevent it from making Opportunity Attacks until your next turn begins."
                        },
                        {
                            name: "Sundering Blow",
                            description: "The next attack made against the target by another creature before your next turn receives a +5 attack roll bonus. This bonus cannot stack with another Sundering Blow."
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 14,
            skills: []
        },
        {
            levelRequired: 15,
            skills: [
                {
                    skillName: "Persistent Rage",
                    description: "Rage lasts for its full 10-minute duration without requiring continued attacks or Bonus Actions. It can still end if you become Unconscious or equip Heavy armor. Once per Long Rest, recover all expended Rage uses when rolling Initiative."
                }
            ]
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: [
                {
                    skillName: "Improved Brutal Strike",
                    description: "Increase your Brutal Strike bonus damage from 1d10 to 2d10. Apply two different Brutal Strike effects whenever you successfully use the feature."
                }
            ]
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Indomitable Might",
                    description: "Whenever the total of a Strength ability check or Strength saving throw is lower than your Strength ability score, you may use your Strength score as the result."
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Gain an Epic Boon feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Primal Champion",
                    description: "Increase your Strength and Constitution ability scores by 4 each. Their maximum values increase to 25."
                }
            ]
        }
    ],

    subClasses: [
        {
            subClassName: "Path of the Berserker",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Frenzy",
                            description: "While raging and using Reckless Attack, the first successful Strength-based attack on your turn deals additional damage. Roll a number of d6s equal to your current Rage damage bonus."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Mindless Rage",
                            description: "Become immune to the Charmed and Frightened conditions while raging. Existing instances of these conditions end when you enter Rage."
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Retaliation",
                            description: "When a creature within 5 feet damages you, use your Reaction to make a melee weapon attack or Unarmed Strike against that creature."
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Intimidating Presence",
                            description: "Use a Bonus Action to frighten selected creatures within 30 feet. Each target makes a Wisdom saving throw against a DC of 8 + your Strength modifier + your proficiency bonus. A failed save causes fear for up to one minute, with repeated saves to end the effect. Recover this ability after a Long Rest or by expending a Rage use."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Path of the Wild Heart",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            castingType: "ritual",
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Animal Speaker",
                            description: "Gain the ability to cast Beast Sense and Speak with Animals exclusively as rituals, using Wisdom as your spellcasting ability.",
                            spells: [
                                "Beast Sense",
                                "Speak with Animals"
                            ]
                        },
                        {
                            skillName: "Rage of the Wilds",
                            description: "Select an animal aspect whenever you activate Rage.",
                            options: [
                                {
                                    name: "Bear",
                                    description: "Gain resistance to all damage types except force, necrotic, psychic, and radiant while raging."
                                },
                                {
                                    name: "Eagle",
                                    description: "Dash and Disengage when activating Rage. You may also perform both actions together using a Bonus Action while raging."
                                },
                                {
                                    name: "Wolf",
                                    description: "Allies gain advantage on attack rolls against enemies located within 5 feet of you while your Rage is active."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Aspect of the Wilds",
                            description: "Select a permanent animal adaptation that may be exchanged after completing a Long Rest.",
                            options: [
                                {
                                    name: "Owl",
                                    description: "Gain Darkvision with a range of 60 feet. If you already possess Darkvision, increase its range by 60 feet."
                                },
                                {
                                    name: "Panther",
                                    description: "Gain a climbing speed equal to your normal movement speed."
                                },
                                {
                                    name: "Salmon",
                                    description: "Gain a swimming speed equal to your normal movement speed."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Nature Speaker",
                            description: "Gain the ability to cast Commune with Nature as a ritual using Wisdom.",
                            spells: [
                                "Commune with Nature"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Power of the Wilds",
                            description: "Select an additional animal-based power whenever you enter Rage.",
                            options: [
                                {
                                    name: "Falcon",
                                    description: "Gain a flying speed equal to your movement speed while raging and not wearing armor."
                                },
                                {
                                    name: "Lion",
                                    description: "Enemies within 5 feet have disadvantage when attacking creatures other than you or another Barbarian using Lion."
                                },
                                {
                                    name: "Ram",
                                    description: "Successfully hitting a Large or smaller creature with a melee attack can knock that creature Prone."
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Path of the World Tree",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Vitality of the Tree",
                            description: "When entering Rage, gain temporary hit points equal to your Barbarian level. At the beginning of subsequent turns while raging, grant a nearby creature other than yourself temporary hit points using a number of d6s equal to your Rage damage bonus."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Branches of the Tree",
                            description: "While raging, use your Reaction when a visible creature within 30 feet begins its turn. Force a Strength saving throw to teleport the creature to an available space near you. You may also reduce its movement speed to zero for the remainder of that turn."
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Battering Roots",
                            description: "Increase your melee reach by 10 feet during your turn when attacking with a Heavy or Versatile melee weapon. Apply either the Push or Topple mastery property in addition to another applicable mastery."
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Travel Along the Tree",
                            description: "Teleport up to 60 feet when activating Rage or using a Bonus Action while raging. Once during each Rage, extend the teleportation range to 150 feet and bring up to six willing nearby creatures."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Path of the Zealot",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            progression: [
                {
                    levelRequired: 3,
                    healingDice: 4,
                    healingDie: 12
                },
                {
                    levelRequired: 6,
                    healingDice: 5,
                    healingDie: 12
                },
                {
                    levelRequired: 12,
                    healingDice: 6,
                    healingDie: 12
                },
                {
                    levelRequired: 17,
                    healingDice: 7,
                    healingDie: 12
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Divine Fury",
                            description: "While raging, the first creature you successfully hit with a weapon or Unarmed Strike on your turn receives additional damage equal to 1d6 plus half your Barbarian level, rounded down. Choose either radiant or necrotic damage."
                        },
                        {
                            skillName: "Warrior of the Gods",
                            description: "Gain a healing pool containing four d12s. Spend dice from this pool as a Bonus Action to restore your own hit points. Recover expended dice after a Long Rest. The maximum pool increases at Barbarian levels 6, 12, and 17."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Fanatical Focus",
                            description: "Once during each Rage, reroll a failed saving throw and add your current Rage damage bonus to the new result. You must accept the new roll."
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Zealous Presence",
                            description: "Release a supernatural battle cry as a Bonus Action. Up to ten other creatures within 60 feet gain advantage on attacks and saving throws until your next turn begins. Recover this ability after a Long Rest or by expending a use of Rage."
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Rage of the Gods",
                            description: "When activating Rage, assume a divine warrior form for up to one minute or until reduced to 0 hit points. This transformation is available once per Long Rest.",
                            effects: [
                                {
                                    name: "Flight",
                                    description: "Gain a flying speed equal to your normal movement speed and the ability to hover."
                                },
                                {
                                    name: "Resistance",
                                    description: "Gain resistance to necrotic, psychic, and radiant damage."
                                },
                                {
                                    name: "Revivification",
                                    description: "When a creature within 30 feet would reach 0 hit points, use your Reaction and expend one Rage use to instead set that creature's hit points to your Barbarian level."
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],

    descriptionStatus: "Mechanical summaries. Verify exact feature restrictions and interactions against the official sourcebook."
} , {
    className: "Bard",
    hitDice: 8,
    primaryAttributes: ["CHA", "DEX"],
    officialPrimaryAttributes: ["CHA"],
    spellAttribute: "CHA",
    classOrigin: "Official",
    ruleset: "2024",
    id: "bard",

    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },

    hitPoints: {
        levelOneBase: 8,
        higherLevelFixed: 5,
        constitutionModifierAddedEachLevel: true
    },

    proficiencies: {
        savingThrows: ["DEX", "CHA"],
        armor: ["Light"],
        weapons: ["Simple"],
        tools: ["Three musical instruments of choice"],
        skills: {
            choose: 3,
            options: [
                "Acrobatics",
                "Animal Handling",
                "Arcana",
                "Athletics",
                "Deception",
                "History",
                "Insight",
                "Intimidation",
                "Investigation",
                "Medicine",
                "Nature",
                "Perception",
                "Performance",
                "Persuasion",
                "Religion",
                "Sleight of Hand",
                "Stealth",
                "Survival"
            ]
        }
    },

    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Leather Armor",
                    "2 Daggers",
                    "Musical Instrument of choice",
                    "Entertainer's Pack",
                    "19 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 90
            }
        ],
        note: "Choose one class starting package. Background equipment is separate."
    },

    multiclassing: {
        requirements: {
            CHA: 13
        },
        proficienciesGained: [
            "Light armor",
            "One skill of choice",
            "One musical instrument of choice"
        ],
        spellSlotContribution: "All Bard class levels",
        note: "You must satisfy the requirements of both your current class and the class you are multiclassing into."
    },

    spellcasting: {
        spellSaveDC: "8 + proficiencyBonus + spellAttributeModifier",
        spellAttackBonus: "proficiencyBonus + spellAttributeModifier",
        spellcastingFocus: ["Musical Instrument"],
        bonusSpellsNote: "Always-prepared spells granted by class or subclass features do not count against your prepared spell limit."
    },

    spellSlots: {
        castingType: "full",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 2, 1, 1, 1, 1] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 3, 1, 1, 1, 1] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 3, 2, 1, 1, 1] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 3, 2, 2, 1, 1] }
        ]
    },

    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            bardicDie: 6,
            cantrips: 2,
            preparedSpells: 4,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            bardicDie: 6,
            cantrips: 2,
            preparedSpells: 5,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            bardicDie: 6,
            cantrips: 2,
            preparedSpells: 6,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            bardicDie: 6,
            cantrips: 3,
            preparedSpells: 7,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            bardicDie: 8,
            cantrips: 3,
            preparedSpells: 9,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            bardicDie: 8,
            cantrips: 3,
            preparedSpells: 10,
            subclassFeature: true
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            bardicDie: 8,
            cantrips: 3,
            preparedSpells: 11,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            bardicDie: 8,
            cantrips: 3,
            preparedSpells: 12,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            bardicDie: 8,
            cantrips: 3,
            preparedSpells: 14,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            bardicDie: 10,
            cantrips: 4,
            preparedSpells: 15,
            subclassFeature: false
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            bardicDie: 10,
            cantrips: 4,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            bardicDie: 10,
            cantrips: 4,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            bardicDie: 10,
            cantrips: 4,
            preparedSpells: 17,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            bardicDie: 10,
            cantrips: 4,
            preparedSpells: 17,
            subclassFeature: true
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 19,
            subclassFeature: false
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 20,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 21,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            bardicDie: 12,
            cantrips: 4,
            preparedSpells: 22,
            subclassFeature: false
        }
    ],

    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Cast Bard spells using Charisma as your spellcasting ability. Begin with two cantrips and four prepared level 1 spells. Recover expended spell slots after completing a Long Rest. You may replace a prepared spell when gaining a Bard level."
                },
                {
                    skillName: "Bardic Inspiration",
                    description: "Use a Bonus Action to grant a Bardic Inspiration die to another creature within 60 feet that can see or hear you. Within one hour, the creature may roll the die after failing a D20 Test and add the result to its original roll. The number of uses equals your Charisma modifier, with a minimum of one.",
                    uses: {
                        calculation: "Charisma Modifier",
                        minimum: 1,
                        recovery: "Long Rest"
                    },
                    dieProgression: [
                        { levelRequired: 1, die: 6 },
                        { levelRequired: 5, die: 8 },
                        { levelRequired: 10, die: 10 },
                        { levelRequired: 15, die: 12 }
                    ]
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Expertise",
                    description: "Select two skills in which you are already proficient. Double your proficiency bonus whenever you perform an ability check using either selected skill."
                },
                {
                    skillName: "Jack of All Trades",
                    description: "Add half your proficiency bonus, rounded down, to ability checks that use a skill proficiency you do not possess and do not otherwise include your proficiency bonus."
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Bard Subclass",
                    description: "Select a Bard college. Gain its additional subclass features at levels 3, 6, and 14."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another feat for which you meet the prerequisites."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Font of Inspiration",
                    description: "Recover all expended Bardic Inspiration uses after a Short or Long Rest. You may also expend a spell slot to restore one expended Bardic Inspiration use."
                }
            ]
        },
        {
            levelRequired: 6,
            skills: []
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Countercharm",
                    description: "When you or a creature within 30 feet fails a saving throw against the Charmed or Frightened condition, use your Reaction to allow an immediate reroll with advantage."
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Expertise",
                    description: "Select two additional skills in which you are already proficient and double your proficiency bonus for those skills."
                }
            ]
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Magical Secrets",
                    description: "When adding or replacing prepared spells, you may select eligible spells from the Bard, Cleric, Druid, or Wizard spell lists. These spells count as Bard spells for you.",
                    spellLists: [
                        "Bard",
                        "Cleric",
                        "Druid",
                        "Wizard"
                    ]
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: []
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Superior Inspiration",
                    description: "When rolling Initiative with fewer than two available Bardic Inspiration uses, restore enough expended uses to bring your available total to two."
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Gain an Epic Boon feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Words of Creation",
                    description: "Always have Power Word Heal and Power Word Kill prepared. When casting either spell, you may affect an additional eligible creature within 10 feet of the original target.",
                    spells: [
                        "Power Word Heal",
                        "Power Word Kill"
                    ]
                }
            ]
        }
    ],

    subClasses: [
        {
            subClassName: "College of Dance",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Dazzling Footwork",
                            description: "While not wearing armor or wielding a shield, gain enhanced defensive, performance, and unarmed combat abilities.",
                            effects: [
                                {
                                    name: "Dance Virtuoso",
                                    description: "Gain advantage on Performance checks involving dancing."
                                },
                                {
                                    name: "Unarmored Defense",
                                    description: "Calculate your Armor Class as 10 + your Dexterity modifier + your Charisma modifier."
                                },
                                {
                                    name: "Agile Strikes",
                                    description: "When expending Bardic Inspiration as part of an Action, Bonus Action, or Reaction, you may also perform an Unarmed Strike."
                                },
                                {
                                    name: "Bardic Damage",
                                    description: "Use Dexterity for Unarmed Strike attack rolls. Your strike can deal bludgeoning damage equal to one roll of your Bardic Inspiration die plus your Dexterity modifier without expending Inspiration."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Inspiring Movement",
                            description: "When a visible enemy ends its turn within 5 feet of you, expend Bardic Inspiration and use your Reaction to move half your speed. An ally within 30 feet may also use its Reaction to move half its speed. Neither movement provokes Opportunity Attacks."
                        },
                        {
                            skillName: "Tandem Footwork",
                            description: "When rolling Initiative, expend a Bardic Inspiration use and roll its die. Add the result to your Initiative and that of eligible allies within 30 feet who can see or hear you."
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Leading Evasion",
                            description: "When making a Dexterity saving throw that normally halves incoming damage, take no damage on success and half damage on failure. Share this benefit with creatures within 5 feet making the same saving throw. This feature is unavailable while Incapacitated."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "College of Glamour",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Beguiling Magic",
                            description: "Always prepare Charm Person and Mirror Image. After casting an eligible leveled Enchantment or Illusion spell, force a visible creature within 60 feet to make a Wisdom saving throw. On failure, impose Charmed or Frightened. Recover the ability after a Long Rest or by expending Bardic Inspiration.",
                            spells: [
                                "Charm Person",
                                "Mirror Image"
                            ]
                        },
                        {
                            skillName: "Mantle of Inspiration",
                            description: "Expend Bardic Inspiration as a Bonus Action. Roll its die and grant selected creatures temporary hit points equal to twice the result. Affected creatures may use their Reactions to move without provoking Opportunity Attacks."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Mantle of Majesty",
                            description: "Always prepare Command. Activate a magical presence for up to one minute, requiring concentration, that permits casting Command as a Bonus Action without expending spell slots. Creatures Charmed by you automatically fail their saving throws against these castings. Recover the ability after a Long Rest or by expending a level 3 or higher spell slot.",
                            spells: [
                                "Command"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Unbreakable Majesty",
                            description: "Activate a supernatural presence as a Bonus Action for up to one minute. When a creature hits you for the first time during a turn, it must succeed on a Charisma saving throw against your spell save DC or its attack misses instead. Recover the ability after a Short or Long Rest."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "College of Lore",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Bonus Proficiencies",
                            description: "Gain proficiency in three additional skills of your choice.",
                            skillProficienciesGranted: 3
                        },
                        {
                            skillName: "Cutting Words",
                            description: "When a visible creature within 60 feet succeeds on an attack roll or ability check, or rolls damage, use your Reaction and expend Bardic Inspiration. Subtract the Inspiration die result from that creature's roll."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Magical Discoveries",
                            description: "Choose two eligible spells from the Cleric, Druid, or Wizard spell lists. They count as Bard spells and remain prepared without counting against your normal prepared spell limit. You may replace a chosen spell when gaining Bard levels.",
                            spellChoices: 2,
                            spellLists: [
                                "Cleric",
                                "Druid",
                                "Wizard"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Peerless Skill",
                            description: "After failing an ability check or attack roll, expend Bardic Inspiration and add the die result to your roll. If the modified roll still fails, the Inspiration use is not consumed."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "College of Spirits",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Channeler",
                            description: "Communicate with spirits through magical implements and gain the Guidance cantrip with an extended range of 60 feet.",
                            spells: [
                                "Guidance"
                            ]
                        },
                        {
                            skillName: "Spirits from Beyond",
                            description: "Channel supernatural spirits through Bardic Inspiration. Roll on the Spirits from Beyond table to determine the spirit and its magical effects. These effects may provide healing, damage, advantages to D20 Tests, or debilitating conditions.",
                            options: [
                                {
                                    name: "Sharpshooter",
                                    description: "Provides an offensive damage effect."
                                },
                                {
                                    name: "Brute",
                                    description: "Channels destructive spiritual force."
                                },
                                {
                                    name: "Beloved",
                                    description: "Provides restorative magic."
                                },
                                {
                                    name: "Priest",
                                    description: "Provides spiritual healing."
                                },
                                {
                                    name: "Fortune Teller",
                                    description: "Provides advantages to eligible D20 Tests."
                                },
                                {
                                    name: "Coward",
                                    description: "Produces a fear-based effect."
                                },
                                {
                                    name: "Trickster",
                                    description: "Produces a magical charm effect."
                                }
                            ],
                            optionsComplete: false
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Empowered Channeling",
                            description: "Improve your connection with spirits through enhanced spellcasting.",
                            effects: [
                                {
                                    name: "Power from Beyond",
                                    description: "Add 1d6 to an eligible healing or damage roll when casting a Bard spell using a spell slot."
                                },
                                {
                                    name: "Spirit Guardians",
                                    description: "Always prepare Spirit Guardians and gain special casting benefits. A modified casting can also provide half cover to allies within its area."
                                }
                            ],
                            spells: [
                                "Spirit Guardians"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Mystical Connection",
                            description: "When determining a random spirit through Spirits from Beyond, roll twice and select the preferred result. Matching rolls allow greater control over the selected spirit effect."
                        }
                    ]
                }
            ],
            descriptionStatus: "Publisher overview. Full spirit table and exact activation limits require additional verification."
        },
        {
            subClassName: "College of Valor",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Combat Inspiration",
                            description: "A creature holding one of your Bardic Inspiration dice may use it to improve offensive or defensive combat capabilities.",
                            options: [
                                {
                                    name: "Offensive Inspiration",
                                    description: "After successfully hitting with a weapon or Unarmed Strike, roll the Bardic Inspiration die and add its result to the damage."
                                },
                                {
                                    name: "Defensive Inspiration",
                                    description: "When hit by an attack, use a Reaction to roll the Bardic Inspiration die and temporarily increase Armor Class against that attack by the result."
                                }
                            ]
                        },
                        {
                            skillName: "Martial Training",
                            description: "Gain proficiency with Martial weapons, training with Medium armor and shields, and the ability to use Simple or Martial weapons as spellcasting focuses.",
                            proficienciesGained: {
                                armor: ["Medium", "Shields"],
                                weapons: ["Martial"]
                            }
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Extra Attack",
                            description: "Perform two attacks whenever you take the Attack action. You may replace one attack with a Bard cantrip that normally requires an Action to cast."
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Battle Magic",
                            description: "After casting a spell with an Action casting time, make one weapon attack using a Bonus Action."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "College of the Moon",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Moon's Inspiration",
                            description: "Enhance Bardic Inspiration through magical powers associated with the moon.",
                            effects: [
                                {
                                    name: "Inspired Eclipse",
                                    description: "When granting Bardic Inspiration as a Bonus Action, become Invisible and teleport to a visible, unoccupied location within 30 feet. Invisibility ends at the beginning of your next turn or when you attack, deal damage, or cast a spell."
                                },
                                {
                                    name: "Lunar Vitality",
                                    description: "Once per turn when restoring hit points with a spell, expend Bardic Inspiration to increase the healing by the die result. The recipient also gains 10 feet of movement speed through the end of its next turn."
                                }
                            ]
                        },
                        {
                            skillName: "Primal Lore",
                            description: "Learn the Druidic language and one additional Druid cantrip that counts as a Bard spell. Gain proficiency in one nature-related skill.",
                            languages: ["Druidic"],
                            additionalCantrips: {
                                choose: 1,
                                spellList: "Druid"
                            },
                            skillProficiencies: {
                                choose: 1,
                                options: [
                                    "Animal Handling",
                                    "Insight",
                                    "Medicine",
                                    "Nature",
                                    "Perception",
                                    "Survival"
                                ]
                            }
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Blessing of Moonlight",
                            description: "Always prepare Moonbeam. Once per Long Rest, modify Moonbeam so that you emit dim light while maintaining it. Whenever a creature fails the spell's saving throw, another visible creature within 60 feet may regain 2d4 hit points.",
                            spells: [
                                "Moonbeam"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Eventide's Splendor",
                            description: "Enhance both of your Moon's Inspiration abilities.",
                            effects: [
                                {
                                    name: "Shadow of the New Moon",
                                    description: "When using Inspired Eclipse, the creature receiving Bardic Inspiration may also become Invisible and use its Reaction to teleport to an unoccupied space within 30 feet."
                                },
                                {
                                    name: "Vibrance of the Full Moon",
                                    description: "Use a d6 roll for Lunar Vitality instead of expending a Bardic Inspiration die."
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],

    descriptionStatus: "Mechanical summaries. Verify exact feature restrictions, spell interactions, and incomplete subclass tables against the official sourcebooks."
} , {
    id: "cleric",
    className: "Cleric",
    classOrigin: "Official",
    ruleset: "2024",
    hitDice: 8,
    primaryAttributes: ["WIS", "CON"],
    officialPrimaryAttributes: ["WIS"],
    spellAttribute: "WIS",
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        publisher: "Wizards of the Coast",
        ruleset: "2024",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },
    hitPoints: {
        levelOneBase: 8,
        higherLevelFixed: 5,
        constitutionModifierAddedEachLevel: true
    },
    proficiencies: {
        savingThrows: ["WIS", "CHA"],
        armor: ["Light", "Medium", "Shields"],
        weapons: ["Simple"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "History",
                "Insight",
                "Medicine",
                "Persuasion",
                "Religion"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Chain Shirt",
                    "Shield",
                    "Mace",
                    "Holy Symbol",
                    "Priest's Pack",
                    "7 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 110
            }
        ]
    },
    multiclassing: {
        requirements: {
            WIS: 13
        },
        proficienciesGained: [
            "Light Armor",
            "Medium Armor",
            "Shields"
        ],
        spellSlotContribution: "all class levels"
    },
    spellcasting: {
        castingType: "Full",
        spellSaveDC: "8 + proficiencyBonus + WISModifier",
        spellAttackBonus: "proficiencyBonus + WISModifier",
        spellcastingFocus: ["Holy Symbol"],
        preparationType: "Prepared",
        changePreparedSpells: "Long Rest",
        recoverSpellSlots: "Long Rest",
        ritualCasting: true,
        bonusSpellsNote: "Always-prepared spells granted by class or subclass features do not count toward the normal prepared spell limit."
    },
    spellSlots: {
        castingType: "full",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 2, 1, 1, 1, 1] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 3, 1, 1, 1, 1] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 3, 2, 1, 1, 1] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 3, 2, 2, 1, 1] }
        ]
    },
    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            channelDivinity: 0,
            divineSparkDice: 0,
            cantrips: 3,
            preparedSpells: 4,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            channelDivinity: 2,
            divineSparkDice: 1,
            cantrips: 3,
            preparedSpells: 5,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            channelDivinity: 2,
            divineSparkDice: 1,
            cantrips: 3,
            preparedSpells: 6,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            channelDivinity: 2,
            divineSparkDice: 1,
            cantrips: 4,
            preparedSpells: 7,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            channelDivinity: 2,
            divineSparkDice: 1,
            cantrips: 4,
            preparedSpells: 9,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            channelDivinity: 3,
            divineSparkDice: 1,
            cantrips: 4,
            preparedSpells: 10,
            subclassFeature: true
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 4,
            preparedSpells: 11,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 4,
            preparedSpells: 12,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 4,
            preparedSpells: 14,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 5,
            preparedSpells: 15,
            subclassFeature: false
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 5,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            channelDivinity: 3,
            divineSparkDice: 2,
            cantrips: 5,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            channelDivinity: 3,
            divineSparkDice: 3,
            cantrips: 5,
            preparedSpells: 17,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            channelDivinity: 3,
            divineSparkDice: 3,
            cantrips: 5,
            preparedSpells: 17,
            subclassFeature: false
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            channelDivinity: 3,
            divineSparkDice: 3,
            cantrips: 5,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            channelDivinity: 3,
            divineSparkDice: 3,
            cantrips: 5,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            channelDivinity: 3,
            divineSparkDice: 3,
            cantrips: 5,
            preparedSpells: 19,
            subclassFeature: true
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            channelDivinity: 4,
            divineSparkDice: 4,
            cantrips: 5,
            preparedSpells: 20,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            channelDivinity: 4,
            divineSparkDice: 4,
            cantrips: 5,
            preparedSpells: 21,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            channelDivinity: 4,
            divineSparkDice: 4,
            cantrips: 5,
            preparedSpells: 22,
            subclassFeature: false
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Cast divine spells using Wisdom. Learn three Cleric cantrips and prepare spells according to your Cleric level. Replace a cantrip when gaining a Cleric level and change prepared leveled spells after a Long Rest."
                },
                {
                    skillName: "Divine Order",
                    description: "Choose a divine role that grants additional combat training or magical knowledge.",
                    choose: 1,
                    options: [
                        {
                            optionName: "Protector",
                            description: "Gain proficiency with Martial weapons and training with Heavy Armor.",
                            proficienciesGained: {
                                weapons: ["Martial"],
                                armor: ["Heavy"]
                            }
                        },
                        {
                            optionName: "Thaumaturge",
                            description: "Learn one additional Cleric cantrip and add your Wisdom modifier, with a minimum bonus of +1, to Intelligence checks involving Arcana or Religion.",
                            additionalCantrips: 1,
                            affectedSkills: [
                                "Arcana",
                                "Religion"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Channel Divinity",
                    description: "Access divine supernatural abilities using a shared pool of charges. Regain one expended charge after a Short Rest or all charges after a Long Rest. Saving throws use your Cleric spell save DC.",
                    options: [
                        {
                            optionName: "Divine Spark",
                            description: "Use a Magic action to heal or damage another visible creature within 30 feet. Roll the Divine Spark dice for your level and add your Wisdom modifier. The target either receives healing or makes a Constitution saving throw against Radiant or Necrotic damage, taking half damage on success.",
                            actionType: "Magic",
                            range: 30,
                            savingThrow: "CON",
                            damageTypes: [
                                "Radiant",
                                "Necrotic"
                            ],
                            dice: "d8",
                            scaling: [
                                { levelRequired: 2, diceCount: 1 },
                                { levelRequired: 7, diceCount: 2 },
                                { levelRequired: 13, diceCount: 3 },
                                { levelRequired: 18, diceCount: 4 }
                            ]
                        },
                        {
                            optionName: "Turn Undead",
                            description: "Use a Magic action to force Undead within 30 feet to make a Wisdom saving throw. Creatures that fail become Frightened and Incapacitated and attempt to flee for up to one minute. Damage to the target, your incapacitation, or your death ends the effect early.",
                            actionType: "Magic",
                            range: 30,
                            savingThrow: "WIS",
                            duration: "1 minute",
                            conditions: [
                                "Frightened",
                                "Incapacitated"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Cleric Subclass",
                    description: "Choose a Divine Domain. Gain its associated features at Cleric levels 3, 6, and 17."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Sear Undead",
                    description: "When using Turn Undead, optionally inflict Radiant damage on Undead that fail their saving throws. Roll a number of d8s equal to your Wisdom modifier, with a minimum of one die. This damage does not prematurely end Turn Undead.",
                    damageType: "Radiant",
                    damageDice: "max(1, WISModifier)d8"
                }
            ]
        },
        {
            levelRequired: 6,
            skills: []
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Blessed Strikes",
                    description: "Choose an enhancement to your weapon attacks or offensive cantrips.",
                    choose: 1,
                    options: [
                        {
                            optionName: "Divine Strike",
                            description: "Once during each of your turns, a successful weapon attack can deal an additional 1d8 Radiant or Necrotic damage.",
                            damageDice: "1d8",
                            damageTypes: [
                                "Radiant",
                                "Necrotic"
                            ]
                        },
                        {
                            optionName: "Potent Spellcasting",
                            description: "Add your Wisdom modifier to damage inflicted by Cleric cantrips.",
                            damageBonus: "WISModifier"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Divine Intervention",
                    description: "Use a Magic action to cast a Cleric spell of fifth level or lower without consuming a spell slot or providing Material components. The selected spell cannot require a Reaction to cast.",
                    actionType: "Magic",
                    maximumSpellLevel: 5,
                    uses: 1,
                    recharge: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Improved Blessed Strikes",
                    description: "Enhance the Blessed Strikes option selected at level 7.",
                    options: [
                        {
                            optionName: "Improved Divine Strike",
                            description: "Increase the additional Divine Strike damage to 2d8.",
                            damageDice: "2d8"
                        },
                        {
                            optionName: "Improved Potent Spellcasting",
                            description: "After damaging a creature with a Cleric cantrip, grant yourself or another creature within 60 feet Temporary Hit Points equal to twice your Wisdom modifier.",
                            temporaryHitPoints: "2 * WISModifier",
                            range: 60
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: []
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Choose an Epic Boon feat or another feat for which you meet the prerequisites."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Greater Divine Intervention",
                    description: "Expand Divine Intervention to include the Wish spell. When Wish is cast through this feature, Divine Intervention becomes unavailable for 2d4 Long Rests.",
                    additionalSpells: ["Wish"],
                    wishRecharge: "2d4 Long Rests"
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Arcana Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Arcana Domain Spells",
                            description: "Gain the following always-prepared spells as your Cleric level increases.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Detect Magic",
                                        "Magic Missile",
                                        "Magic Weapon",
                                        "Nystul's Magic Aura"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Counterspell",
                                        "Dispel Magic"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Arcane Eye",
                                        "Leomund's Secret Chest"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Bigby's Hand",
                                        "Teleportation Circle"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Student of Arcana",
                            description: "Gain proficiency in Arcana or another starting Cleric skill. Learn two Wizard cantrips, one of which can be replaced whenever you gain a Cleric level.",
                            additionalCantrips: 2,
                            cantripSource: "Wizard"
                        },
                        {
                            skillName: "Modify Magic",
                            description: "Spend one Channel Divinity charge to enhance a spell without requiring an additional action.",
                            options: [
                                {
                                    optionName: "Fortifying Spell",
                                    description: "Give one spell target Temporary Hit Points equal to 2d8 plus your Cleric level.",
                                    temporaryHitPoints: "2d8 + clericLevel"
                                },
                                {
                                    optionName: "Tenacious Spell",
                                    description: "Apply a 1d6 penalty to the initial saving throw of a visible creature that successfully saves against your spell, potentially causing it to fail.",
                                    savingThrowPenalty: "1d6"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Dispelling Recovery",
                            description: "Immediately after using a spell slot to heal a creature or remove one of its conditions, cast Dispel Magic as part of the same action, without using another slot. Recover this feature after a Short or Long Rest or by spending one Channel Divinity charge.",
                            additionalSpell: "Dispel Magic",
                            uses: 1,
                            recharge: [
                                "Short Rest",
                                "Long Rest",
                                "Channel Divinity"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Magical Mastery",
                            description: "Choose one Wizard spell from each of spell levels six through nine. These spells remain prepared and may individually be replaced with same-level Wizard spells when gaining Cleric levels.",
                            additionalPreparedSpells: 4,
                            spellSource: "Wizard",
                            spellLevels: [6, 7, 8, 9]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Grave Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Grave Domain Spells",
                            description: "Gain additional always-prepared spells associated with mortality and resurrection.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Detect Evil and Good",
                                        "False Life",
                                        "Gentle Repose",
                                        "Ray of Enfeeblement",
                                        "Spare the Dying"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Revivify",
                                        "Vampiric Touch"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Blight",
                                        "Death Ward"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Dispel Evil and Good",
                                        "Raise Dead"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Circle of Mortality",
                            description: "Gain supernatural control over wounded and dying creatures.",
                            effects: [
                                {
                                    effectName: "Pull of Death",
                                    description: "Once per turn, deal an additional 1d4 Necrotic damage when damaging an injured creature with a spell or attack roll. Increase this damage to 1d6 at Cleric level 11.",
                                    damageType: "Necrotic",
                                    scaling: [
                                        {
                                            levelRequired: 3,
                                            damageDice: "1d4"
                                        },
                                        {
                                            levelRequired: 11,
                                            damageDice: "1d6"
                                        }
                                    ]
                                },
                                {
                                    effectName: "Return to Life",
                                    description: "Cast Spare the Dying using a Bonus Action. When a spell or Channel Divinity heals a creature at zero Hit Points, maximize the healing dice instead of rolling them."
                                }
                            ]
                        },
                        {
                            skillName: "Path to the Grave",
                            description: "Spend one Channel Divinity charge as a Bonus Action to curse a visible creature within 30 feet until your next turn begins. The target suffers Disadvantage on attacks and saving throws. End the curse when you or a visible ally hits the target to add Necrotic or Radiant damage equal to your Cleric level.",
                            actionType: "Bonus Action",
                            range: 30,
                            channelDivinityCost: 1,
                            bonusDamage: "clericLevel",
                            damageTypes: [
                                "Necrotic",
                                "Radiant"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Sentinel at Death's Door",
                            description: "When you or a visible Bloodied creature within 60 feet is hit by an attack, use a Reaction to halve its damage and cancel effects dependent on a Critical Hit.",
                            actionType: "Reaction",
                            range: 60,
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Divine Reaper",
                            description: "Gain additional mastery over Necromancy and the transition between life and death.",
                            effects: [
                                {
                                    effectName: "Enhanced Necromancy",
                                    description: "Spend one Channel Divinity charge to add another target to a qualifying Necromancy spell of level five or lower, or a Grave Domain spell. Both targets must be within the spell's range, and required costly or consumed components must be supplied for each target.",
                                    channelDivinityCost: 1,
                                    additionalTargets: 1
                                },
                                {
                                    effectName: "Keeper of Souls",
                                    description: "When an enemy dies within 60 feet, restore Hit Points to yourself or a visible creature within 60 feet. Healing equals twice your Cleric level. You cannot use this benefit while Incapacitated.",
                                    healing: "2 * clericLevel",
                                    range: 60,
                                    uses: 1,
                                    recharge: [
                                        "Short Rest",
                                        "Long Rest",
                                        "Level 6+ Spell Slot"
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Knowledge Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Forgotten Realms: Heroes of Faerun",
                publicationYear: 2025,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Blessings of Knowledge",
                            description: "Gain proficiency in one type of Artisan's Tools and choose two scholarly skills in which you gain both proficiency and Expertise.",
                            proficienciesGained: {
                                tools: {
                                    choose: 1,
                                    category: "Artisan's Tools"
                                },
                                skills: {
                                    choose: 2,
                                    expertise: true,
                                    options: [
                                        "Arcana",
                                        "History",
                                        "Nature",
                                        "Religion"
                                    ]
                                }
                            }
                        },
                        {
                            skillName: "Knowledge Domain Spells",
                            description: "Gain additional always-prepared spells associated with knowledge, discovery, and mental magic.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Command",
                                        "Comprehend Languages",
                                        "Detect Magic",
                                        "Detect Thoughts",
                                        "Identify",
                                        "Mind Spike"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Dispel Magic",
                                        "Nondetection",
                                        "Tongues"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Arcane Eye",
                                        "Banishment",
                                        "Confusion"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Legend Lore",
                                        "Scrying",
                                        "Synaptic Static"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Mind Magic",
                            description: "Use a Magic action and spend one Channel Divinity charge to cast a prepared Divination spell from your Knowledge Domain spell list without using a spell slot or Material components.",
                            actionType: "Magic",
                            channelDivinityCost: 1,
                            spellSchool: "Divination"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Unfettered Mind",
                            description: "Communicate telepathically within 60 feet with a number of creatures equal to your Wisdom modifier, with a minimum of one. Gain Intelligence saving throw proficiency or another missing saving throw proficiency if you already possess it.",
                            telepathyRange: 60,
                            maximumTargets: "max(1, WISModifier)",
                            savingThrowProficiency: "INT"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Divine Foreknowledge",
                            description: "Use a Bonus Action to gain Advantage on D20 Tests for one hour. Recover this feature after a Long Rest or by expending a spell slot of sixth level or higher.",
                            actionType: "Bonus Action",
                            duration: "1 hour",
                            uses: 1,
                            recharge: [
                                "Long Rest",
                                "Level 6+ Spell Slot"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Life Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Disciple of Life",
                            description: "Healing delivered by a spell using a spell slot receives a bonus equal to two plus the slot's level. The additional healing applies on the casting turn.",
                            healingBonus: "2 + spellSlotLevel"
                        },
                        {
                            skillName: "Life Domain Spells",
                            description: "Gain additional always-prepared healing and restorative spells.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Aid",
                                        "Bless",
                                        "Cure Wounds",
                                        "Lesser Restoration"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Mass Healing Word",
                                        "Revivify"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Aura of Life",
                                        "Death Ward"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Greater Restoration",
                                        "Mass Cure Wounds"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Preserve Life",
                            description: "Use a Magic action and spend one Channel Divinity charge to distribute healing among Bloodied creatures within 30 feet, including yourself. Healing cannot raise a recipient above half its maximum Hit Points.",
                            actionType: "Magic",
                            range: 30,
                            channelDivinityCost: 1,
                            healingPool: "5 * clericLevel",
                            maximumTargetHealthPercentage: 50
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Blessed Healer",
                            description: "Immediately after casting a spell with a spell slot that heals another creature, recover Hit Points yourself equal to two plus the slot's level.",
                            selfHealing: "2 + spellSlotLevel"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Supreme Healing",
                            description: "Whenever a spell or Channel Divinity would require rolling dice to determine healing, use the maximum possible values of those dice instead."
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Light Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Light Domain Spells",
                            description: "Gain additional always-prepared spells involving fire, illumination, and revelation.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Burning Hands",
                                        "Faerie Fire",
                                        "Scorching Ray",
                                        "See Invisibility"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Daylight",
                                        "Fireball"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Arcane Eye",
                                        "Wall of Fire"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Flame Strike",
                                        "Scrying"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Radiance of the Dawn",
                            description: "Spend one Channel Divinity charge as a Magic action to dispel nearby magical darkness and inflict Radiant damage on chosen creatures within 30 feet. Targets make a Constitution saving throw for half damage.",
                            actionType: "Magic",
                            range: 30,
                            channelDivinityCost: 1,
                            savingThrow: "CON",
                            damageType: "Radiant",
                            damage: "2d10 + clericLevel"
                        },
                        {
                            skillName: "Warding Flare",
                            description: "Use a Reaction to impose Disadvantage on an attack made by a visible creature within 30 feet, before the attack's outcome is determined.",
                            actionType: "Reaction",
                            range: 30,
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Improved Warding Flare",
                            description: "Recover all Warding Flare uses after a Short or Long Rest. When activating Warding Flare, you may also grant Temporary Hit Points to the creature being attacked.",
                            temporaryHitPoints: "2d6 + WISModifier",
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Corona of Light",
                            description: "Use a Magic action to emit sunlight for up to one minute. Enemies inside the Bright Light have Disadvantage on saving throws against Radiance of the Dawn and spells dealing Fire or Radiant damage.",
                            actionType: "Magic",
                            brightLightRadius: 60,
                            additionalDimLightRadius: 30,
                            duration: "1 minute",
                            damageTypes: [
                                "Fire",
                                "Radiant"
                            ],
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Trickery Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Blessing of the Trickster",
                            description: "Use a Magic action to grant yourself or a willing creature within 30 feet Advantage on Stealth checks. The benefit lasts until your next Long Rest or until reassigned.",
                            actionType: "Magic",
                            range: 30,
                            affectedSkill: "Stealth",
                            maximumTargets: 1
                        },
                        {
                            skillName: "Trickery Domain Spells",
                            description: "Gain additional always-prepared illusion, deception, and infiltration spells.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Charm Person",
                                        "Disguise Self",
                                        "Invisibility",
                                        "Pass without Trace"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Hypnotic Pattern",
                                        "Nondetection"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Confusion",
                                        "Dimension Door"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Dominate Person",
                                        "Modify Memory"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Invoke Duplicity",
                            description: "Use a Bonus Action and one Channel Divinity charge to create an intangible illusion of yourself within 30 feet. It lasts up to one minute and requires no Concentration.",
                            actionType: "Bonus Action",
                            channelDivinityCost: 1,
                            initialRange: 30,
                            maximumRange: 120,
                            duration: "1 minute",
                            concentrationRequired: false,
                            effects: [
                                {
                                    effectName: "Cast Spells",
                                    description: "Cast spells from the illusion's location while continuing to use your own senses."
                                },
                                {
                                    effectName: "Distract",
                                    description: "Gain Advantage on attacks against a creature that can see the illusion when both you and the illusion are within five feet of that creature."
                                },
                                {
                                    effectName: "Move",
                                    description: "Use a Bonus Action to relocate the illusion by up to 30 feet, while keeping it within 120 feet of yourself.",
                                    movement: 30,
                                    actionType: "Bonus Action"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Trickster's Transposition",
                            description: "When creating or repositioning your Invoke Duplicity illusion using a Bonus Action, you can exchange locations with it by teleporting."
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Improved Duplicity",
                            description: "Improve the offensive and restorative capabilities of your Invoke Duplicity illusion.",
                            effects: [
                                {
                                    effectName: "Shared Distraction",
                                    description: "You and your allies gain Advantage on attacks against creatures within five feet of the illusion.",
                                    range: 5
                                },
                                {
                                    effectName: "Healing Illusion",
                                    description: "When the illusion disappears, heal yourself or a chosen creature within five feet of it for an amount equal to your Cleric level.",
                                    healing: "clericLevel",
                                    range: 5
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "War Domain",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Guided Strike",
                            description: "When you or another creature within 30 feet misses an attack, spend one Channel Divinity charge to add +10 to the attack roll. Helping another creature requires a Reaction.",
                            range: 30,
                            channelDivinityCost: 1,
                            attackRollBonus: 10
                        },
                        {
                            skillName: "War Domain Spells",
                            description: "Gain additional always-prepared combat and defensive spells.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Guiding Bolt",
                                        "Magic Weapon",
                                        "Shield of Faith",
                                        "Spiritual Weapon"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Crusader's Mantle",
                                        "Spirit Guardians"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Fire Shield",
                                        "Freedom of Movement"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Hold Monster",
                                        "Steel Wind Strike"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "War Priest",
                            description: "Make a weapon attack or Unarmed Strike using a Bonus Action. Recover all available uses after a Short or Long Rest.",
                            actionType: "Bonus Action",
                            attacks: 1,
                            uses: "max(1, WISModifier)",
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "War God's Blessing",
                            description: "Spend one Channel Divinity charge instead of a spell slot to cast Shield of Faith or Spiritual Weapon. The spell requires no Concentration and lasts up to one minute, ending early if recast, if you become Incapacitated, or if you die.",
                            channelDivinityCost: 1,
                            concentrationRequired: false,
                            duration: "1 minute",
                            availableSpells: [
                                "Shield of Faith",
                                "Spiritual Weapon"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Avatar of Battle",
                            description: "Gain permanent Resistance to Bludgeoning, Piercing, and Slashing damage.",
                            resistances: [
                                "Bludgeoning",
                                "Piercing",
                                "Slashing"
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    descriptionStatus: "Mechanical summaries of official revised features."
} , {
    id: "druid",
    className: "Druid",
    classOrigin: "Official",
    ruleset: "2024",
    hitDice: 8,
    primaryAttributes: ["WIS", "CON"],
    officialPrimaryAttributes: ["WIS"],
    spellAttribute: "WIS",
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        publisher: "Wizards of the Coast",
        ruleset: "2024",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },
    hitPoints: {
        levelOneBase: 8,
        higherLevelFixed: 5,
        constitutionModifierAddedEachLevel: true
    },
    proficiencies: {
        savingThrows: ["INT", "WIS"],
        armor: ["Light", "Shields"],
        weapons: ["Simple"],
        tools: ["Herbalism Kit"],
        skills: {
            choose: 2,
            options: [
                "Animal Handling",
                "Arcana",
                "Insight",
                "Medicine",
                "Nature",
                "Perception",
                "Religion",
                "Survival"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Leather Armor",
                    "Shield",
                    "Sickle",
                    "Druidic Focus (Quarterstaff)",
                    "Explorer's Pack",
                    "Herbalism Kit",
                    "9 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 50
            }
        ]
    },
    multiclassing: {
        requirements: {
            WIS: 13
        },
        proficienciesGained: [
            "Light Armor",
            "Shields"
        ],
        spellSlotContribution: "all class levels"
    },
    spellcasting: {
        castingType: "Full",
        spellSaveDC: "8 + proficiencyBonus + WISModifier",
        spellAttackBonus: "proficiencyBonus + WISModifier",
        spellcastingFocus: ["Druidic Focus"],
        preparationType: "Prepared",
        changePreparedSpells: "Long Rest",
        recoverSpellSlots: "Long Rest",
        ritualCasting: true,
        bonusSpellsNote: "Always-prepared spells granted by class or subclass features do not count toward the normal prepared spell limit."
    },
    spellSlots: {
        castingType: "full",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 2, 1, 1, 1, 1] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 3, 1, 1, 1, 1] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 3, 2, 1, 1, 1] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 3, 2, 2, 1, 1] }
        ]
    },
    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            wildShapeUses: 0,
            wildShapeKnownForms: 0,
            wildShapeMaxCR: 0,
            wildShapeFlyingAllowed: false,
            cantrips: 2,
            preparedSpells: 4,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            wildShapeUses: 2,
            wildShapeKnownForms: 4,
            wildShapeMaxCR: 0.25,
            wildShapeFlyingAllowed: false,
            cantrips: 2,
            preparedSpells: 5,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            wildShapeUses: 2,
            wildShapeKnownForms: 4,
            wildShapeMaxCR: 0.25,
            wildShapeFlyingAllowed: false,
            cantrips: 2,
            preparedSpells: 6,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            wildShapeUses: 2,
            wildShapeKnownForms: 6,
            wildShapeMaxCR: 0.5,
            wildShapeFlyingAllowed: false,
            cantrips: 3,
            preparedSpells: 7,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            wildShapeUses: 2,
            wildShapeKnownForms: 6,
            wildShapeMaxCR: 0.5,
            wildShapeFlyingAllowed: false,
            cantrips: 3,
            preparedSpells: 9,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            wildShapeUses: 3,
            wildShapeKnownForms: 6,
            wildShapeMaxCR: 0.5,
            wildShapeFlyingAllowed: false,
            cantrips: 3,
            preparedSpells: 10,
            subclassFeature: true
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            wildShapeUses: 3,
            wildShapeKnownForms: 6,
            wildShapeMaxCR: 0.5,
            wildShapeFlyingAllowed: false,
            cantrips: 3,
            preparedSpells: 11,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 3,
            preparedSpells: 12,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 3,
            preparedSpells: 14,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 15,
            subclassFeature: true
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 16,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 17,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 17,
            subclassFeature: true
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            wildShapeUses: 3,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 18,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            wildShapeUses: 4,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 19,
            subclassFeature: false
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            wildShapeUses: 4,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 20,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            wildShapeUses: 4,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 21,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            wildShapeUses: 4,
            wildShapeKnownForms: 8,
            wildShapeMaxCR: 1,
            wildShapeFlyingAllowed: true,
            cantrips: 4,
            preparedSpells: 22,
            subclassFeature: false
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Cast primal spells using Wisdom. Learn two Druid cantrips and prepare spells according to your Druid level. Replace a cantrip whenever you gain a Druid level and change prepared leveled spells after a Long Rest."
                },
                {
                    skillName: "Druidic",
                    description: "Learn the secret Druidic language and permanently prepare Speak with Animals. Other Druidic speakers automatically recognize hidden messages written in Druidic. Non-speakers require a successful DC 15 Intelligence (Investigation) check to notice them and magic to decipher them.",
                    languagesGained: ["Druidic"],
                    additionalSpells: ["Speak with Animals"],
                    detectionDC: 15,
                    detectionSkill: "Investigation"
                },
                {
                    skillName: "Primal Order",
                    description: "Choose a sacred role that enhances your magical abilities or martial training.",
                    choose: 1,
                    options: [
                        {
                            optionName: "Magician",
                            description: "Learn one additional Druid cantrip. Add your Wisdom modifier, with a minimum bonus of +1, to Intelligence checks involving Arcana or Nature.",
                            additionalCantrips: 1,
                            affectedSkills: [
                                "Arcana",
                                "Nature"
                            ]
                        },
                        {
                            optionName: "Warden",
                            description: "Gain proficiency with Martial weapons and training with Medium Armor.",
                            proficienciesGained: {
                                weapons: ["Martial"],
                                armor: ["Medium"]
                            }
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Wild Shape",
                    description: "Use a Bonus Action to transform into a known Beast form. Maintain the transformation for a number of hours equal to half your Druid level. You may end the transformation early using a Bonus Action.",
                    actionType: "Bonus Action",
                    durationHours: "druidLevel / 2",
                    temporaryHitPoints: "druidLevel",
                    recovery: {
                        shortRest: 1,
                        longRest: "All"
                    },
                    recommendedStartingForms: [
                        "Rat",
                        "Riding Horse",
                        "Spider",
                        "Wolf"
                    ],
                    formReplacement: {
                        recharge: "Long Rest",
                        maximumReplacements: 1
                    },
                    scaling: [
                        {
                            levelRequired: 2,
                            knownForms: 4,
                            maximumCR: 0.25,
                            flyingAllowed: false
                        },
                        {
                            levelRequired: 4,
                            knownForms: 6,
                            maximumCR: 0.5,
                            flyingAllowed: false
                        },
                        {
                            levelRequired: 8,
                            knownForms: 8,
                            maximumCR: 1,
                            flyingAllowed: true
                        }
                    ],
                    useScaling: [
                        {
                            levelRequired: 2,
                            uses: 2
                        },
                        {
                            levelRequired: 6,
                            uses: 3
                        },
                        {
                            levelRequired: 17,
                            uses: 4
                        }
                    ],
                    transformationRules: {
                        retainHitPoints: true,
                        retainHitDice: true,
                        retainCreatureType: true,
                        retainMentalAttributes: true,
                        retainClassFeatures: true,
                        retainFeats: true,
                        retainLanguages: true,
                        retainProficiencies: true,
                        retainSpeech: true,
                        maintainConcentration: true,
                        canCastSpells: false,
                        retainedAttributes: [
                            "INT",
                            "WIS",
                            "CHA"
                        ],
                        equipmentOptions: [
                            "Drop",
                            "Merge",
                            "Wear"
                        ],
                        description: "Use the Beast's applicable physical statistics while retaining your mental abilities and other specified character statistics. Compare applicable skill and saving throw modifiers and use the higher value. Merged equipment becomes inactive.",
                        endsEarlyWhen: [
                            "Wild Shape is used again",
                            "Incapacitated",
                            "Death",
                            "Voluntarily ended"
                        ]
                    }
                },
                {
                    skillName: "Wild Companion",
                    description: "Use a Magic action to cast Find Familiar by consuming a spell slot or one Wild Shape use. No Material components are needed. The familiar is a Fey creature and disappears after your next Long Rest.",
                    actionType: "Magic",
                    spellName: "Find Familiar",
                    familiarCreatureType: "Fey",
                    materialComponentsRequired: false,
                    resourceOptions: [
                        "Spell Slot",
                        "Wild Shape"
                    ],
                    duration: "Until Long Rest"
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Druid Subclass",
                    description: "Choose a Druid Circle. Gain its special abilities at Druid levels 3, 6, 10, and 14."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Wild Resurgence",
                    description: "Convert magical resources between spell slots and Wild Shape uses without requiring an action.",
                    effects: [
                        {
                            effectName: "Restore Wild Shape",
                            description: "Once on each of your turns, when you have no Wild Shape uses remaining, consume a spell slot to restore one use.",
                            spellSlotCost: 1,
                            wildShapeUsesRestored: 1,
                            requiresEmptyWildShapePool: true,
                            frequency: "Once per turn"
                        },
                        {
                            effectName: "Restore Spell Slot",
                            description: "Expend one Wild Shape use to gain a first-level spell slot.",
                            wildShapeCost: 1,
                            spellSlotLevel: 1,
                            uses: 1,
                            recharge: "Long Rest"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 6,
            skills: []
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Elemental Fury",
                    description: "Choose an enhancement to your offensive cantrips or physical attacks.",
                    choose: 1,
                    options: [
                        {
                            optionName: "Potent Spellcasting",
                            description: "Add your Wisdom modifier to damage dealt by Druid cantrips.",
                            damageBonus: "WISModifier"
                        },
                        {
                            optionName: "Primal Strike",
                            description: "Once during each of your turns, add elemental damage to a successful weapon attack or Wild Shape Beast attack.",
                            damageDice: "1d8",
                            damageTypes: [
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Thunder"
                            ],
                            frequency: "Once per turn"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: []
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: []
        },
        {
            levelRequired: 15,
            skills: [
                {
                    skillName: "Improved Elemental Fury",
                    description: "Enhance the Elemental Fury option selected at level 7.",
                    options: [
                        {
                            optionName: "Improved Potent Spellcasting",
                            description: "Increase the range of Druid cantrips with an existing range of at least 10 feet.",
                            minimumOriginalRange: 10,
                            additionalRange: 300
                        },
                        {
                            optionName: "Improved Primal Strike",
                            description: "Increase the additional elemental damage of Primal Strike to 2d8.",
                            damageDice: "2d8"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Beast Spells",
                    description: "Cast spells while transformed through Wild Shape. Spells requiring costly or consumed Material components remain unavailable in Beast form.",
                    canCastInWildShape: true,
                    costlyComponentsAllowed: false,
                    consumedComponentsAllowed: false
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Choose an Epic Boon feat or another feat for which you qualify.",
                    recommendedFeat: "Boon of Dimensional Travel"
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Archdruid",
                    description: "Gain superior control over primal magic, transformations, and your natural lifespan.",
                    effects: [
                        {
                            effectName: "Evergreen Wild Shape",
                            description: "Restore one Wild Shape use when rolling Initiative if you have none remaining.",
                            wildShapeUsesRestored: 1,
                            trigger: "Roll Initiative"
                        },
                        {
                            effectName: "Nature Magician",
                            description: "Convert one or more Wild Shape uses into a single spell slot without requiring an action. Each expended use contributes two levels to the resulting slot.",
                            spellSlotLevel: "2 * wildShapeUsesExpended",
                            uses: 1,
                            recharge: "Long Rest"
                        },
                        {
                            effectName: "Longevity",
                            description: "Your biological aging slows to one year for every ten years that pass.",
                            agingMultiplier: 0.1
                        }
                    ]
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Circle of the Land",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Circle of the Land Spells",
                            description: "Select a land type after each Long Rest. The selected terrain determines your additional prepared spells.",
                            choose: 1,
                            changeSelection: "Long Rest",
                            options: [
                                {
                                    optionName: "Arid",
                                    spells: [
                                        {
                                            levelRequired: 3,
                                            spellNames: [
                                                "Blur",
                                                "Burning Hands",
                                                "Fire Bolt"
                                            ]
                                        },
                                        {
                                            levelRequired: 5,
                                            spellNames: ["Fireball"]
                                        },
                                        {
                                            levelRequired: 7,
                                            spellNames: ["Blight"]
                                        },
                                        {
                                            levelRequired: 9,
                                            spellNames: ["Wall of Stone"]
                                        }
                                    ]
                                },
                                {
                                    optionName: "Polar",
                                    spells: [
                                        {
                                            levelRequired: 3,
                                            spellNames: [
                                                "Fog Cloud",
                                                "Hold Person",
                                                "Ray of Frost"
                                            ]
                                        },
                                        {
                                            levelRequired: 5,
                                            spellNames: ["Sleet Storm"]
                                        },
                                        {
                                            levelRequired: 7,
                                            spellNames: ["Ice Storm"]
                                        },
                                        {
                                            levelRequired: 9,
                                            spellNames: ["Cone of Cold"]
                                        }
                                    ]
                                },
                                {
                                    optionName: "Temperate",
                                    spells: [
                                        {
                                            levelRequired: 3,
                                            spellNames: [
                                                "Misty Step",
                                                "Shocking Grasp",
                                                "Sleep"
                                            ]
                                        },
                                        {
                                            levelRequired: 5,
                                            spellNames: ["Lightning Bolt"]
                                        },
                                        {
                                            levelRequired: 7,
                                            spellNames: ["Freedom of Movement"]
                                        },
                                        {
                                            levelRequired: 9,
                                            spellNames: ["Tree Stride"]
                                        }
                                    ]
                                },
                                {
                                    optionName: "Tropical",
                                    spells: [
                                        {
                                            levelRequired: 3,
                                            spellNames: [
                                                "Acid Splash",
                                                "Ray of Sickness",
                                                "Web"
                                            ]
                                        },
                                        {
                                            levelRequired: 5,
                                            spellNames: ["Stinking Cloud"]
                                        },
                                        {
                                            levelRequired: 7,
                                            spellNames: ["Polymorph"]
                                        },
                                        {
                                            levelRequired: 9,
                                            spellNames: ["Insect Plague"]
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Land's Aid",
                            description: "Use a Magic action and one Wild Shape use to create a burst of primal energy. Chosen creatures within the area make Constitution saving throws, receiving full Necrotic damage on failure or half on success. One chosen creature in the area also receives healing.",
                            actionType: "Magic",
                            wildShapeCost: 1,
                            range: 60,
                            area: {
                                shape: "Sphere",
                                radius: 10
                            },
                            damageType: "Necrotic",
                            savingThrow: "CON",
                            scaling: [
                                {
                                    levelRequired: 3,
                                    damageDice: "2d6",
                                    healingDice: "2d6"
                                },
                                {
                                    levelRequired: 10,
                                    damageDice: "3d6",
                                    healingDice: "3d6"
                                },
                                {
                                    levelRequired: 14,
                                    damageDice: "4d6",
                                    healingDice: "4d6"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Natural Recovery",
                            description: "Gain additional spellcasting endurance through your connection to the natural world.",
                            effects: [
                                {
                                    effectName: "Free Circle Spell",
                                    description: "Cast one prepared Circle spell of first level or higher without expending a spell slot.",
                                    uses: 1,
                                    recharge: "Long Rest"
                                },
                                {
                                    effectName: "Spell Slot Recovery",
                                    description: "Recover expended spell slots after a Short Rest. Their combined levels cannot exceed half your Druid level rounded up, and no recovered slot may exceed fifth level.",
                                    maximumCombinedSpellLevels: "Math.ceil(druidLevel / 2)",
                                    maximumSpellSlotLevel: 5,
                                    uses: 1,
                                    recharge: "Long Rest",
                                    trigger: "Short Rest"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Nature's Ward",
                            description: "Gain immunity to the Poisoned condition and damage Resistance determined by your currently selected land type.",
                            conditionImmunities: ["Poisoned"],
                            resistances: [
                                {
                                    landType: "Arid",
                                    damageType: "Fire"
                                },
                                {
                                    landType: "Polar",
                                    damageType: "Cold"
                                },
                                {
                                    landType: "Temperate",
                                    damageType: "Lightning"
                                },
                                {
                                    landType: "Tropical",
                                    damageType: "Poison"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Nature's Sanctuary",
                            description: "Spend one Wild Shape use as a Magic action to create protective spectral vegetation. You and your allies receive Half Cover while inside the area, and allies receive your current Nature's Ward damage Resistance.",
                            actionType: "Magic",
                            wildShapeCost: 1,
                            range: 120,
                            duration: "1 minute",
                            area: {
                                shape: "Cube",
                                size: 15
                            },
                            coverType: "Half Cover",
                            sharesNatureWardResistance: true,
                            endsEarlyWhen: [
                                "Incapacitated",
                                "Death"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Circle of the Moon",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Circle Forms",
                            description: "Enhance Wild Shape by allowing more powerful Beast forms, improving your Armor Class, and increasing the Temporary Hit Points received when transforming.",
                            maximumCR: "Math.floor(druidLevel / 3)",
                            armorClass: "Math.max(beastAC, 13 + WISModifier)",
                            temporaryHitPoints: "3 * druidLevel",
                            scaling: [
                                {
                                    levelRequired: 3,
                                    maximumCR: 1
                                },
                                {
                                    levelRequired: 6,
                                    maximumCR: 2
                                },
                                {
                                    levelRequired: 9,
                                    maximumCR: 3
                                },
                                {
                                    levelRequired: 12,
                                    maximumCR: 4
                                },
                                {
                                    levelRequired: 15,
                                    maximumCR: 5
                                },
                                {
                                    levelRequired: 18,
                                    maximumCR: 6
                                }
                            ],
                            flyingFormsLevelRequired: 8
                        },
                        {
                            skillName: "Circle of the Moon Spells",
                            description: "Gain additional always-prepared lunar spells. These particular spells can be cast while transformed through Wild Shape.",
                            castableInWildShape: true,
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Cure Wounds",
                                        "Moonbeam",
                                        "Starry Wisp"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: ["Conjure Animals"]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: ["Fount of Moonlight"]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: ["Mass Cure Wounds"]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Improved Circle Forms",
                            description: "Gain enhanced offensive and defensive abilities while using Wild Shape.",
                            effects: [
                                {
                                    effectName: "Lunar Radiance",
                                    description: "When a Beast form attack hits, choose between its original damage type and Radiant damage.",
                                    additionalDamageType: "Radiant"
                                },
                                {
                                    effectName: "Increased Toughness",
                                    description: "Add your Wisdom modifier to Constitution saving throws while transformed.",
                                    savingThrow: "CON",
                                    savingThrowBonus: "WISModifier"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Moonlight Step",
                            description: "Use a Bonus Action to teleport to a visible, unoccupied location within 30 feet. Gain Advantage on your next attack roll before your current turn ends. Restore individual uses by consuming spell slots of second level or higher.",
                            actionType: "Bonus Action",
                            teleportDistance: 30,
                            uses: "max(1, WISModifier)",
                            advantageOnNextAttack: true,
                            recharge: [
                                "Long Rest",
                                "Level 2+ Spell Slot"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Lunar Form",
                            description: "Gain additional lunar damage and the ability to transport companions using Moonlight Step.",
                            effects: [
                                {
                                    effectName: "Improved Lunar Radiance",
                                    description: "Once per turn, add Radiant damage to a successful Beast form attack.",
                                    damageDice: "2d10",
                                    damageType: "Radiant",
                                    frequency: "Once per turn"
                                },
                                {
                                    effectName: "Shared Moonlight",
                                    description: "When activating Moonlight Step, teleport one willing creature within 10 feet of yourself to a visible, unoccupied location within 10 feet of your destination.",
                                    additionalTargets: 1,
                                    initialTargetRange: 10,
                                    destinationRange: 10
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Circle of the Sea",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Circle of the Sea Spells",
                            description: "Gain additional always-prepared spells associated with water, storms, and oceanic magic.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Fog Cloud",
                                        "Gust of Wind",
                                        "Ray of Frost",
                                        "Thunderwave"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Lightning Bolt",
                                        "Water Breathing"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Control Water",
                                        "Ice Storm"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Conjure Elemental",
                                        "Hold Monster"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Wrath of the Sea",
                            description: "Spend one Wild Shape use as a Bonus Action to surround yourself with magical ocean spray for ten minutes. Upon activation and through subsequent Bonus Actions, force one visible creature in the area to make a Constitution saving throw. Failure causes Cold damage and allows you to push a Large or smaller target away.",
                            actionType: "Bonus Action",
                            wildShapeCost: 1,
                            duration: "10 minutes",
                            area: {
                                shape: "Emanation",
                                radius: 5
                            },
                            savingThrow: "CON",
                            damageDice: "max(1, WISModifier)d6",
                            damageType: "Cold",
                            pushDistance: 15,
                            maximumPushTargetSize: "Large",
                            concentrationRequired: false,
                            endsEarlyWhen: [
                                "Dismissed",
                                "Reactivated",
                                "Incapacitated"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Aquatic Affinity",
                            description: "Increase the radius of Wrath of the Sea and gain a swimming speed equal to your normal Speed.",
                            wrathOfTheSeaRadius: 10,
                            swimmingSpeed: "speed"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Stormborn",
                            description: "While Wrath of the Sea remains active, gain a flying speed equal to your normal Speed and Resistance to storm-associated damage types.",
                            flyingSpeed: "speed",
                            resistances: [
                                "Cold",
                                "Lightning",
                                "Thunder"
                            ],
                            requiresWrathOfTheSea: true
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Oceanic Gift",
                            description: "Manifest Wrath of the Sea around a willing creature within 60 feet instead of yourself. The creature receives all its current benefits and uses your Wisdom modifier and spell save DC. Spend two Wild Shape uses to bestow the effect on both yourself and the creature.",
                            range: 60,
                            options: [
                                {
                                    optionName: "Empower Ally",
                                    wildShapeCost: 1,
                                    targets: 1
                                },
                                {
                                    optionName: "Shared Oceanic Gift",
                                    wildShapeCost: 2,
                                    targets: 2
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Circle of the Stars",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Star Map",
                            description: "Create an astronomical focus for your Druid spells. While holding it, Guidance and Guiding Bolt remain prepared. Cast Guiding Bolt without consuming a spell slot a limited number of times. A one-hour ritual can replace a lost map.",
                            additionalSpells: [
                                "Guidance",
                                "Guiding Bolt"
                            ],
                            spellcastingFocus: true,
                            freeSpell: "Guiding Bolt",
                            freeSpellUses: "max(1, WISModifier)",
                            recharge: "Long Rest",
                            replacementTime: "1 hour",
                            mapForms: [
                                "Constellation Scroll",
                                "Perforated Stone Tablet",
                                "Engraved Owlbear Hide",
                                "Bound Star Charts",
                                "Engraved Crystal",
                                "Etched Glass Disk"
                            ]
                        },
                        {
                            skillName: "Starry Form",
                            description: "Use a Bonus Action and one Wild Shape use to assume a luminous constellation form without replacing your normal statistics. Choose a constellation that grants additional supernatural abilities.",
                            actionType: "Bonus Action",
                            wildShapeCost: 1,
                            duration: "10 minutes",
                            retainGameStatistics: true,
                            brightLightRadius: 10,
                            additionalDimLightRadius: 10,
                            choose: 1,
                            options: [
                                {
                                    optionName: "Archer",
                                    description: "When activating Starry Form and through subsequent Bonus Actions, make a ranged spell attack against one creature within 60 feet.",
                                    actionType: "Bonus Action",
                                    attackType: "Ranged Spell Attack",
                                    range: 60,
                                    damageType: "Radiant",
                                    damage: "1d8 + WISModifier"
                                },
                                {
                                    optionName: "Chalice",
                                    description: "When casting a healing spell with a spell slot, provide additional healing to yourself or another creature within 30 feet.",
                                    range: 30,
                                    healing: "1d8 + WISModifier"
                                },
                                {
                                    optionName: "Dragon",
                                    description: "When making Intelligence checks, Wisdom checks, or Constitution saving throws to maintain Concentration, treat natural d20 results below ten as ten.",
                                    minimumD20Roll: 10,
                                    affectedChecks: [
                                        "INT",
                                        "WIS"
                                    ],
                                    affectedSavingThrows: [
                                        "CON (Concentration)"
                                    ]
                                }
                            ],
                            endsEarlyWhen: [
                                "Dismissed",
                                "Incapacitated",
                                "Reactivated"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Cosmic Omen",
                            description: "Roll a die after a Long Rest to determine whether you receive Weal or Woe. The result determines which Reaction you can use to influence a visible creature's upcoming D20 Test.",
                            actionType: "Reaction",
                            range: 30,
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest",
                            options: [
                                {
                                    optionName: "Weal",
                                    rollResult: "Even",
                                    description: "Add 1d6 to the result of the target's D20 Test.",
                                    rollModifier: "+1d6"
                                },
                                {
                                    optionName: "Woe",
                                    rollResult: "Odd",
                                    description: "Subtract 1d6 from the result of the target's D20 Test.",
                                    rollModifier: "-1d6"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Twinkling Constellations",
                            description: "Enhance all three Starry Form options and allow yourself to switch active constellations at the start of each turn.",
                            changeConstellation: "Start of Turn",
                            options: [
                                {
                                    optionName: "Improved Archer",
                                    damage: "2d8 + WISModifier",
                                    damageType: "Radiant"
                                },
                                {
                                    optionName: "Improved Chalice",
                                    healing: "2d8 + WISModifier"
                                },
                                {
                                    optionName: "Improved Dragon",
                                    flyingSpeed: 20,
                                    hover: true
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Full of Stars",
                            description: "While Starry Form is active, become partially incorporeal and gain Resistance to physical damage.",
                            requiresStarryForm: true,
                            resistances: [
                                "Bludgeoning",
                                "Piercing",
                                "Slashing"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Circle of Vermin",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "D&D Beyond Drops: Treasures of Baldur's Gate",
                publicationYear: 2026,
                publicationMonth: "December",
                ruleset: "2024",
                publisher: "Wizards of the Coast",
                sourceType: "Digital Supplement",
                url: "https://www.dndbeyond.com/en/library/subscriber-content"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Circle of Vermin Spells",
                            description: "Gain additional always-prepared spells associated with animals, swarms, and fear.",
                            spells: [
                                {
                                    levelRequired: 3,
                                    spellNames: [
                                        "Animal Friendship",
                                        "Animal Messenger",
                                        "Expeditious Retreat",
                                        "Pass without Trace"
                                    ]
                                },
                                {
                                    levelRequired: 5,
                                    spellNames: [
                                        "Conjure Animals",
                                        "Fear"
                                    ]
                                },
                                {
                                    levelRequired: 7,
                                    spellNames: [
                                        "Conjure Vermin",
                                        "Phantasmal Killer"
                                    ]
                                },
                                {
                                    levelRequired: 9,
                                    spellNames: [
                                        "Insect Plague",
                                        "Yolande's Regal Presence"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Vermin Companions",
                            description: "Expand Wild Companion to allow certain swarms as familiar forms. Swarm familiars gain additional damage and area-control abilities.",
                            additionalFamiliarForms: [
                                "Swarm of Bats",
                                "Swarm of Piranhas",
                                "Swarm of Rats"
                            ],
                            effects: [
                                {
                                    effectName: "Biting Menace",
                                    description: "When the swarm ends its turn occupying another creature's space, that creature receives Piercing damage.",
                                    damageDice: "1d10",
                                    damageType: "Piercing",
                                    trigger: "End of Familiar's Turn"
                                },
                                {
                                    effectName: "Underfoot",
                                    description: "Enemies treat the area surrounding the swarm as Difficult Terrain unless the swarm is Incapacitated or its Speed is zero.",
                                    area: {
                                        shape: "Emanation",
                                        radius: 5
                                    },
                                    terrainType: "Difficult Terrain",
                                    affectsEnemiesOnly: true
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Strengthened Swarm",
                            description: "While a swarm familiar is summoned, gain enhanced movement and grant the familiar improved durability and damage options.",
                            effects: [
                                {
                                    effectName: "Greater Vigor",
                                    description: "Increase the summoned swarm's current and maximum Hit Points and improve its Armor Class.",
                                    additionalHitPoints: "3 * druidLevel",
                                    armorClassBonus: "WISModifier"
                                },
                                {
                                    effectName: "Scamper",
                                    description: "Gain a climbing speed equal to your normal Speed and move across walls or ceilings without using your hands.",
                                    climbingSpeed: "speed",
                                    canClimbCeilings: true,
                                    handsRequired: false
                                },
                                {
                                    effectName: "Vile Bites",
                                    description: "Allow the swarm's Biting Menace damage to be either Piercing or Necrotic.",
                                    damageTypes: [
                                        "Piercing",
                                        "Necrotic"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Vermin Protectors",
                            description: "Use a Bonus Action to surround yourself with intangible vermin spirits for ten minutes. Recover the feature after a Long Rest or by expending one Wild Shape use.",
                            actionType: "Bonus Action",
                            uses: 1,
                            duration: "10 minutes",
                            area: {
                                shape: "Emanation",
                                radius: 5
                            },
                            recharge: [
                                "Long Rest",
                                "Wild Shape"
                            ],
                            effects: [
                                {
                                    effectName: "Cloak of Scurrying Limbs",
                                    description: "When activating the spirits and through subsequent Bonus Actions, take both the Dash and Disengage actions.",
                                    additionalActions: [
                                        "Dash",
                                        "Disengage"
                                    ],
                                    actionType: "Bonus Action"
                                },
                                {
                                    effectName: "Infectious Bites",
                                    description: "When you hit a creature with an attack or your familiar inflicts Biting Menace damage, force the target to make a Constitution saving throw. Failure inflicts Necrotic damage and pushes the target ten feet away from you.",
                                    savingThrow: "CON",
                                    damageDice: "1d8",
                                    damageType: "Necrotic",
                                    pushDistance: 10
                                }
                            ],
                            endsEarlyWhen: [
                                "Dismissed",
                                "Reactivated",
                                "Incapacitated"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Vermin Dominion",
                            description: "Enhance your offensive swarm familiar and defensive vermin spirits while a swarm familiar is summoned.",
                            effects: [
                                {
                                    effectName: "Biting Assault",
                                    description: "Creatures damaged by your swarm familiar's Biting Menace must succeed on a Strength saving throw or fall Prone.",
                                    savingThrow: "STR",
                                    condition: "Prone"
                                },
                                {
                                    effectName: "Swarm Defense",
                                    description: "Gain Resistance to physical damage while Vermin Protectors remains active.",
                                    requiresVerminProtectors: true,
                                    resistances: [
                                        "Bludgeoning",
                                        "Piercing",
                                        "Slashing"
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    descriptionStatus: "Mechanical summaries of official revised features."
} , {
    id: "fighter",
    className: "Fighter",
    classOrigin: "Official",
    ruleset: "2024",
    hitDice: 10,
    primaryAttributes: ["STR", "DEX", "CON"],
    officialPrimaryAttributes: ["STR", "DEX"],
    primaryAttributeNote: "Strength or Dexterity is the official primary ability depending on the character's combat style.",
    spellAttribute: null,
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        publisher: "Wizards of the Coast",
        ruleset: "2024",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },
    hitPoints: {
        levelOneBase: 10,
        higherLevelFixed: 6,
        constitutionModifierAddedEachLevel: true
    },
    proficiencies: {
        savingThrows: ["STR", "CON"],
        armor: [
            "Light",
            "Medium",
            "Heavy",
            "Shields"
        ],
        weapons: [
            "Simple",
            "Martial"
        ],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Acrobatics",
                "Animal Handling",
                "Athletics",
                "History",
                "Insight",
                "Intimidation",
                "Persuasion",
                "Perception",
                "Survival"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Chain Mail",
                    "Greatsword",
                    "Flail",
                    "8 Javelins",
                    "Dungeoneer's Pack",
                    "4 GP"
                ]
            },
            {
                optionId: "B",
                items: [
                    "Studded Leather Armor",
                    "Scimitar",
                    "Shortsword",
                    "Longbow",
                    "20 Arrows",
                    "Quiver",
                    "Dungeoneer's Pack",
                    "11 GP"
                ]
            },
            {
                optionId: "C",
                goldGP: 155
            }
        ]
    },
    multiclassing: {
        requirements: {
            anyOf: [
                { STR: 13 },
                { DEX: 13 }
            ]
        },
        proficienciesGained: [
            "Martial Weapons",
            "Light Armor",
            "Medium Armor",
            "Shields"
        ],
        spellSlotContribution: "none unless a spellcasting subclass applies"
    },
    spellcasting: null,
    spellSlots: {
        castingType: "none",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: null,
        levels: [
            { levelRequired: 1, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] }
        ]
    },
    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            secondWindUses: 2,
            weaponMastery: 3,
            actionSurgeUses: 0,
            indomitableUses: 0,
            attacksPerAction: 1,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            secondWindUses: 2,
            weaponMastery: 3,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 1,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            secondWindUses: 2,
            weaponMastery: 3,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 1,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 1,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 2,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 2,
            subclassFeature: false
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 2,
            subclassFeature: true
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 0,
            attacksPerAction: 2,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            secondWindUses: 3,
            weaponMastery: 4,
            actionSurgeUses: 1,
            indomitableUses: 1,
            attacksPerAction: 2,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 1,
            attacksPerAction: 2,
            subclassFeature: true
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 1,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 1,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 2,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 2,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            secondWindUses: 4,
            weaponMastery: 5,
            actionSurgeUses: 1,
            indomitableUses: 2,
            attacksPerAction: 3,
            subclassFeature: true
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            secondWindUses: 4,
            weaponMastery: 6,
            actionSurgeUses: 1,
            indomitableUses: 2,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            secondWindUses: 4,
            weaponMastery: 6,
            actionSurgeUses: 2,
            indomitableUses: 3,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            secondWindUses: 4,
            weaponMastery: 6,
            actionSurgeUses: 2,
            indomitableUses: 3,
            attacksPerAction: 3,
            subclassFeature: true
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            secondWindUses: 4,
            weaponMastery: 6,
            actionSurgeUses: 2,
            indomitableUses: 3,
            attacksPerAction: 3,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            secondWindUses: 4,
            weaponMastery: 6,
            actionSurgeUses: 2,
            indomitableUses: 3,
            attacksPerAction: 4,
            subclassFeature: false
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Fighting Style",
                    description: "Choose a Fighting Style feat. Whenever you gain a Fighter level, you may replace your selected style with another eligible Fighting Style feat.",
                    choose: 1,
                    options: [
                        "Archery",
                        "Blind Fighting",
                        "Defense",
                        "Dueling",
                        "Great Weapon Fighting",
                        "Interception",
                        "Protection",
                        "Thrown Weapon Fighting",
                        "Two-Weapon Fighting",
                        "Unarmed Fighting"
                    ]
                },
                {
                    skillName: "Second Wind",
                    description: "Use a Bonus Action to restore your own Hit Points. Recover one expended use after a Short Rest and all expended uses after a Long Rest.",
                    actionType: "Bonus Action",
                    healing: "1d10 + fighterLevel",
                    recovery: {
                        shortRest: 1,
                        longRest: "All"
                    },
                    scaling: [
                        {
                            levelRequired: 1,
                            uses: 2
                        },
                        {
                            levelRequired: 4,
                            uses: 3
                        },
                        {
                            levelRequired: 10,
                            uses: 4
                        }
                    ]
                },
                {
                    skillName: "Weapon Mastery",
                    description: "Choose Simple or Martial weapon types whose mastery properties you can activate. Exchange one selected weapon type after a Long Rest.",
                    weaponCategories: [
                        "Simple",
                        "Martial"
                    ],
                    changeSelection: "Long Rest",
                    maximumReplacements: 1,
                    scaling: [
                        {
                            levelRequired: 1,
                            masteredWeapons: 3
                        },
                        {
                            levelRequired: 4,
                            masteredWeapons: 4
                        },
                        {
                            levelRequired: 10,
                            masteredWeapons: 5
                        },
                        {
                            levelRequired: 16,
                            masteredWeapons: 6
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Action Surge",
                    description: "Take one additional action during your current turn, excluding the Magic action. Recover all expended uses after a Short or Long Rest.",
                    additionalActions: 1,
                    excludedActions: ["Magic"],
                    maximumUsesPerTurn: 1,
                    recharge: [
                        "Short Rest",
                        "Long Rest"
                    ],
                    scaling: [
                        {
                            levelRequired: 2,
                            uses: 1
                        },
                        {
                            levelRequired: 17,
                            uses: 2
                        }
                    ]
                },
                {
                    skillName: "Tactical Mind",
                    description: "After failing an ability check, expend one Second Wind use to add 1d10 to the roll instead of healing. If the modified result still fails, retain the Second Wind use.",
                    secondWindCost: 1,
                    abilityCheckBonus: "1d10",
                    refundOnFailure: true
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Fighter Subclass",
                    description: "Choose a Fighter specialization and gain its associated features at Fighter levels 3, 7, 10, 15, and 18."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Extra Attack",
                    description: "Make two attacks whenever you take the Attack action during your turn.",
                    attacksPerAction: 2
                },
                {
                    skillName: "Tactical Shift",
                    description: "When activating Second Wind as a Bonus Action, move up to half your Speed without provoking Opportunity Attacks.",
                    movement: "speed / 2",
                    provokesOpportunityAttacks: false,
                    trigger: "Second Wind"
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 7,
            skills: []
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Indomitable",
                    description: "After failing a saving throw, reroll it and add your Fighter level to the new result. You must accept the new roll.",
                    savingThrowBonus: "fighterLevel",
                    recharge: "Long Rest",
                    scaling: [
                        {
                            levelRequired: 9,
                            uses: 1
                        },
                        {
                            levelRequired: 13,
                            uses: 2
                        },
                        {
                            levelRequired: 17,
                            uses: 3
                        }
                    ]
                },
                {
                    skillName: "Tactical Master",
                    description: "When attacking with a weapon whose mastery you have unlocked, replace its normal mastery property with Push, Sap, or Slow for that individual attack.",
                    masteryOptions: [
                        "Push",
                        "Sap",
                        "Slow"
                    ]
                }
            ]
        },
        {
            levelRequired: 10,
            skills: []
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Two Extra Attacks",
                    description: "Increase the number of attacks made with the Attack action to three.",
                    attacksPerAction: 3
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: [
                {
                    skillName: "Improved Indomitable",
                    description: "Increase your available Indomitable uses to two per Long Rest.",
                    uses: 2,
                    recharge: "Long Rest"
                },
                {
                    skillName: "Studied Attacks",
                    description: "When you miss an attack against a creature, gain Advantage on your next attack against that creature if made before your next turn ends.",
                    trigger: "Missed Attack",
                    grantsAdvantage: true,
                    duration: "Until end of next turn"
                }
            ]
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: [
                {
                    skillName: "Improved Action Surge",
                    description: "Increase your available Action Surge uses to two. You may still activate it only once during a turn.",
                    uses: 2,
                    maximumUsesPerTurn: 1,
                    recharge: [
                        "Short Rest",
                        "Long Rest"
                    ]
                },
                {
                    skillName: "Greater Indomitable",
                    description: "Increase your available Indomitable uses to three per Long Rest.",
                    uses: 3,
                    recharge: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 18,
            skills: []
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Choose an Epic Boon feat or another feat for which you qualify.",
                    recommendedFeat: "Boon of Combat Prowess"
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Three Extra Attacks",
                    description: "Increase the number of attacks made with the Attack action to four.",
                    attacksPerAction: 4
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Arcane Archer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Arcane Archer Lore",
                            description: "Gain proficiency in Arcana and Nature. Replace redundant proficiencies with eligible Fighter skills. Learn one of two magical cantrips using Intelligence.",
                            proficienciesGained: {
                                skills: [
                                    "Arcana",
                                    "Nature"
                                ]
                            },
                            cantrips: {
                                choose: 1,
                                options: [
                                    "Druidcraft",
                                    "Prestidigitation"
                                ]
                            }
                        },
                        {
                            skillName: "Arcane Shot",
                            description: "Apply magical effects to ranged attacks made with a weapon possessing the Ammunition property. Learn two Arcane Shot options initially and additional options at higher levels.",
                            uses: "max(1, INTModifier)",
                            maximumUsesPerTurn: 1,
                            savingThrowDC: "8 + proficiencyBonus + INTModifier",
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ],
                            scaling: [
                                {
                                    levelRequired: 3,
                                    knownOptions: 2,
                                    dice: "d6"
                                },
                                {
                                    levelRequired: 7,
                                    knownOptions: 3,
                                    dice: "d6"
                                },
                                {
                                    levelRequired: 10,
                                    knownOptions: 4,
                                    dice: "d8"
                                },
                                {
                                    levelRequired: 15,
                                    knownOptions: 5,
                                    dice: "d10"
                                },
                                {
                                    levelRequired: 18,
                                    knownOptions: 6,
                                    dice: "d12"
                                }
                            ],
                            options: [
                                {
                                    optionName: "Banishing Shot",
                                    description: "Deal additional Psychic damage and force a Charisma save. Failure temporarily banishes the target, rendering it Incapacitated with no movement until its next turn ends.",
                                    damageType: "Psychic",
                                    damageDice: "1 * arcaneShotDie",
                                    savingThrow: "CHA",
                                    condition: "Incapacitated"
                                },
                                {
                                    optionName: "Beguiling Shot",
                                    description: "Deal additional Psychic damage and force a Wisdom save. Failure charms the target toward you or a chosen nearby ally until your next turn begins. Hostile actions by the charmer can end the effect.",
                                    damageType: "Psychic",
                                    damageDice: "2 * arcaneShotDie",
                                    savingThrow: "WIS",
                                    condition: "Charmed"
                                },
                                {
                                    optionName: "Bursting Shot",
                                    description: "Inflict additional Force damage on the original target and creatures within the surrounding ten-foot area.",
                                    damageType: "Force",
                                    damageDice: "2 * arcaneShotDie",
                                    radius: 10
                                },
                                {
                                    optionName: "Enfeebling Shot",
                                    description: "Inflict Necrotic damage and force a Constitution save. Failure poisons the target until its next turn ends and reduces the damage it inflicts through successful attacks.",
                                    damageType: "Necrotic",
                                    damageDice: "2 * arcaneShotDie",
                                    savingThrow: "CON",
                                    condition: "Poisoned",
                                    attackDamageReduction: "1 * arcaneShotDie"
                                },
                                {
                                    optionName: "Grasping Shot",
                                    description: "Deal additional Slashing damage and force a Strength save. Failure restrains the target with magical brambles for up to one minute. An Athletics check can remove them.",
                                    damageType: "Slashing",
                                    damageDice: "1 * arcaneShotDie",
                                    savingThrow: "STR",
                                    condition: "Restrained",
                                    duration: "1 minute"
                                },
                                {
                                    optionName: "Piercing Shot",
                                    description: "Replace the attack roll with a projectile traveling through a 30-foot line that ignores cover. Creatures make Dexterity saves against normal attack damage plus additional Piercing damage, receiving half on success.",
                                    damageType: "Piercing",
                                    damageDice: "2 * arcaneShotDie",
                                    savingThrow: "DEX",
                                    area: {
                                        shape: "Line",
                                        length: 30,
                                        width: 1
                                    }
                                },
                                {
                                    optionName: "Seeking Shot",
                                    description: "Direct ammunition toward a creature seen within the last minute, ignoring partial cover. A target within the weapon's long range makes a Dexterity save. Failure causes normal attack damage plus Force damage and reveals its location; success halves the damage.",
                                    damageType: "Force",
                                    damageDice: "2 * arcaneShotDie",
                                    savingThrow: "DEX",
                                    revealsLocationOnFailure: true
                                },
                                {
                                    optionName: "Shadow Shot",
                                    description: "Deal additional Psychic damage and force a Wisdom save. Failure blinds the target until its next turn ends.",
                                    damageType: "Psychic",
                                    damageDice: "1 * arcaneShotDie",
                                    savingThrow: "WIS",
                                    condition: "Blinded"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Curving Shot",
                            description: "Immediately after missing a ranged attack with an Ammunition weapon, use a Bonus Action to redirect the projectile toward another visible creature within weapon range and 60 feet of the original target. Make a new attack roll.",
                            actionType: "Bonus Action",
                            additionalTargetRange: 60
                        },
                        {
                            skillName: "Magical Ammunition",
                            description: "Use a Magic action to enchant ammunition and fire it at a visible solid surface, triggering the selected magical effect. The ammunition is destroyed when the effect ends.",
                            actionType: "Magic",
                            uses: 1,
                            recharge: [
                                "Short Rest",
                                "Long Rest",
                                "Second Wind"
                            ],
                            options: [
                                {
                                    optionName: "Darkening Ammunition",
                                    description: "Create magical shadows around the impact point, extinguishing ordinary flames and penalizing Perception checks and Passive Perception.",
                                    radius: 15,
                                    duration: "1 minute",
                                    perceptionPenalty: 5
                                },
                                {
                                    optionName: "Unlocking Ammunition",
                                    description: "Unlock nonmagical locks and release stuck or barred objects in the surrounding area. A loud sound accompanies the effect.",
                                    radius: 15,
                                    audibleRange: 300
                                },
                                {
                                    optionName: "Vine Ammunition",
                                    description: "Generate a climbable magical vine from the projectile's impact location.",
                                    vineLength: 120,
                                    duration: "10 minutes"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Ever-Ready Shot",
                            description: "Recover one expended Arcane Shot use when rolling Initiative.",
                            usesRestored: 1,
                            trigger: "Roll Initiative"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Indomitable Teleport",
                            description: "After successfully resolving a saving throw through Indomitable, teleport to a visible, unoccupied location within 60 feet.",
                            teleportDistance: 60,
                            trigger: "Successful Indomitable Saving Throw"
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Masterful Shots",
                            description: "When a visible creature misses you with an attack, use a Reaction to move away by up to half your Speed without provoking Opportunity Attacks. You may then make a ranged attack against that creature if it remains within weapon range.",
                            actionType: "Reaction",
                            movement: "speed / 2",
                            provokesOpportunityAttacks: false,
                            additionalAttacks: 1
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Banneret",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Forgotten Realms: Heroes of Faerun",
                publicationYear: 2025,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Knightly Envoy",
                            description: "Gain diplomatic abilities through language training, magical comprehension, and social expertise.",
                            effects: [
                                {
                                    effectName: "Comprehension",
                                    description: "Cast Comprehend Languages exclusively as a Ritual using Charisma.",
                                    additionalSpell: "Comprehend Languages",
                                    ritualOnly: true
                                },
                                {
                                    effectName: "Polyglot",
                                    description: "Learn one additional language. After a Long Rest, you may replace it with a language encountered during the previous 24 hours.",
                                    additionalLanguages: 1,
                                    changeSelection: "Long Rest"
                                },
                                {
                                    effectName: "Well Spoken",
                                    description: "Gain proficiency in one additional social skill.",
                                    proficienciesGained: {
                                        skills: {
                                            choose: 1,
                                            options: [
                                                "Insight",
                                                "Intimidation",
                                                "Persuasion",
                                                "Performance"
                                            ]
                                        }
                                    }
                                }
                            ]
                        },
                        {
                            skillName: "Group Recovery",
                            description: "When using Second Wind to recover Hit Points, heal selected allies within 30 feet. The number of eligible allies depends on your Charisma modifier.",
                            trigger: "Second Wind",
                            range: 30,
                            maximumTargets: "max(1, CHAModifier)",
                            healingPerTarget: "1d4 + fighterLevel",
                            uses: 1,
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Team Tactics",
                            description: "Allies selected through Group Recovery gain Advantage on D20 Tests until your next turn begins.",
                            trigger: "Group Recovery",
                            grantsAdvantage: true,
                            affectedRolls: ["D20 Tests"],
                            duration: "Until start of next turn"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Rallying Surge",
                            description: "When activating Action Surge, allow selected allies within 30 feet to immediately attack or reposition using their Reactions.",
                            trigger: "Action Surge",
                            range: 30,
                            maximumTargets: "max(1, CHAModifier)",
                            options: [
                                {
                                    optionName: "Attack",
                                    description: "The ally makes one weapon attack or Unarmed Strike.",
                                    actionType: "Reaction",
                                    attacks: 1
                                },
                                {
                                    optionName: "Move",
                                    description: "The ally moves up to half its Speed without provoking Opportunity Attacks.",
                                    actionType: "Reaction",
                                    movement: "speed / 2",
                                    provokesOpportunityAttacks: false
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Shared Resilience",
                            description: "When a visible ally within 60 feet fails a saving throw, spend one use of Indomitable and your Reaction to let the ally reroll with a bonus equal to your Fighter level. The ally must accept the new result.",
                            actionType: "Reaction",
                            range: 60,
                            indomitableCost: 1,
                            savingThrowBonus: "fighterLevel"
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Inspiring Commander",
                            description: "Expand your tactical leadership and become immune to emotional manipulation and supernatural fear.",
                            effects: [
                                {
                                    effectName: "Bolstered Rally",
                                    groupRecoveryRange: 60,
                                    rallyingSurgeRange: 60
                                },
                                {
                                    effectName: "Unshakable Bravery",
                                    conditionImmunities: [
                                        "Charmed",
                                        "Frightened"
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Battle Master",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Combat Superiority",
                            description: "Learn specialized combat maneuvers fueled by Superiority Dice. Only one maneuver may be applied to each attack. Learn additional maneuvers as you gain Fighter levels.",
                            savingThrowDC: "8 + proficiencyBonus + chosenAttributeModifier",
                            savingThrowAttributes: [
                                "STR",
                                "DEX"
                            ],
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ],
                            maximumManeuversPerAttack: 1,
                            scaling: [
                                {
                                    levelRequired: 3,
                                    superiorityDice: 4,
                                    diceType: "d8",
                                    knownManeuvers: 3
                                },
                                {
                                    levelRequired: 7,
                                    superiorityDice: 5,
                                    diceType: "d8",
                                    knownManeuvers: 5
                                },
                                {
                                    levelRequired: 10,
                                    superiorityDice: 5,
                                    diceType: "d10",
                                    knownManeuvers: 7
                                },
                                {
                                    levelRequired: 15,
                                    superiorityDice: 6,
                                    diceType: "d10",
                                    knownManeuvers: 9
                                },
                                {
                                    levelRequired: 18,
                                    superiorityDice: 6,
                                    diceType: "d12",
                                    knownManeuvers: 9
                                }
                            ],
                            options: [
                                {
                                    optionName: "Ambush",
                                    description: "Spend a Superiority Die to improve a Stealth check or Initiative roll.",
                                    affectedRolls: [
                                        "Stealth",
                                        "Initiative"
                                    ]
                                },
                                {
                                    optionName: "Bait and Switch",
                                    description: "Exchange places with a willing adjacent creature using at least five feet of movement without provoking Opportunity Attacks. Grant either participant a temporary AC bonus equal to the Superiority Die.",
                                    range: 5,
                                    armorClassBonus: "superiorityDie",
                                    duration: "Until start of next turn"
                                },
                                {
                                    optionName: "Commander's Strike",
                                    description: "Replace one of your attacks and spend a Superiority Die to let a willing ally make a weapon attack or Unarmed Strike using its Reaction. Add the die to its damage on a hit."
                                },
                                {
                                    optionName: "Commanding Presence",
                                    description: "Add a Superiority Die to an Intimidation, Performance, or Persuasion check.",
                                    affectedSkills: [
                                        "Intimidation",
                                        "Performance",
                                        "Persuasion"
                                    ]
                                },
                                {
                                    optionName: "Disarming Attack",
                                    description: "Add a Superiority Die to a successful attack's damage. The target must succeed on a Strength save or drop a held object.",
                                    savingThrow: "STR"
                                },
                                {
                                    optionName: "Distracting Strike",
                                    description: "Add a Superiority Die to attack damage. Grant Advantage to the next attack made against the target by another attacker before your next turn begins."
                                },
                                {
                                    optionName: "Evasive Footwork",
                                    description: "Use a Bonus Action to Disengage and increase your AC by the Superiority Die result until your next turn begins.",
                                    actionType: "Bonus Action",
                                    armorClassBonus: "superiorityDie"
                                },
                                {
                                    optionName: "Feinting Attack",
                                    description: "Use a Bonus Action to gain Advantage on your next attack this turn against a creature within five feet. Add the Superiority Die to damage if the attack hits.",
                                    actionType: "Bonus Action",
                                    range: 5
                                },
                                {
                                    optionName: "Goading Attack",
                                    description: "Add a Superiority Die to attack damage. A failed Wisdom save causes the target to have Disadvantage on attacks against creatures other than you until your next turn ends.",
                                    savingThrow: "WIS"
                                },
                                {
                                    optionName: "Lunging Attack",
                                    description: "Use a Bonus Action to Dash. Add the Superiority Die to a qualifying melee attack's damage after moving at least five feet in a straight line immediately before the hit.",
                                    actionType: "Bonus Action",
                                    minimumMovement: 5
                                },
                                {
                                    optionName: "Maneuvering Attack",
                                    description: "Add a Superiority Die to attack damage and let a willing ally use its Reaction to move up to half its Speed without provoking Opportunity Attacks from your target."
                                },
                                {
                                    optionName: "Menacing Attack",
                                    description: "Add a Superiority Die to attack damage. Force the target to make a Wisdom save or become Frightened until your next turn ends.",
                                    savingThrow: "WIS",
                                    condition: "Frightened"
                                },
                                {
                                    optionName: "Parry",
                                    description: "Use a Reaction to reduce damage from a melee attack by a Superiority Die plus your chosen Strength or Dexterity modifier.",
                                    actionType: "Reaction",
                                    damageReduction: "superiorityDie + chosenAttributeModifier"
                                },
                                {
                                    optionName: "Precision Attack",
                                    description: "After missing an attack, add a Superiority Die to its attack roll to potentially convert it into a successful hit.",
                                    attackRollBonus: "superiorityDie"
                                },
                                {
                                    optionName: "Pushing Attack",
                                    description: "Add a Superiority Die to weapon or Unarmed Strike damage. A Large or smaller target that fails a Strength save may be pushed up to 15 feet.",
                                    savingThrow: "STR",
                                    pushDistance: 15,
                                    maximumTargetSize: "Large"
                                },
                                {
                                    optionName: "Rally",
                                    description: "Use a Bonus Action to grant a nearby ally Temporary Hit Points equal to a Superiority Die plus half your Fighter level rounded down.",
                                    actionType: "Bonus Action",
                                    range: 30,
                                    temporaryHitPoints: "superiorityDie + Math.floor(fighterLevel / 2)"
                                },
                                {
                                    optionName: "Riposte",
                                    description: "When a creature misses you with a melee attack, use a Reaction to counterattack and add your Superiority Die to damage if successful.",
                                    actionType: "Reaction",
                                    trigger: "Missed Enemy Melee Attack"
                                },
                                {
                                    optionName: "Sweeping Attack",
                                    description: "After landing a melee attack, damage a second creature within your reach and five feet of the original target if the initial attack roll would also hit it.",
                                    additionalTargetRange: 5,
                                    additionalDamage: "superiorityDie"
                                },
                                {
                                    optionName: "Tactical Assessment",
                                    description: "Add a Superiority Die to a History, Investigation, or Insight check.",
                                    affectedSkills: [
                                        "History",
                                        "Investigation",
                                        "Insight"
                                    ]
                                },
                                {
                                    optionName: "Trip Attack",
                                    description: "Add a Superiority Die to weapon or Unarmed Strike damage. A Large or smaller target that fails a Strength save falls Prone.",
                                    savingThrow: "STR",
                                    condition: "Prone",
                                    maximumTargetSize: "Large"
                                }
                            ]
                        },
                        {
                            skillName: "Student of War",
                            description: "Gain proficiency with one type of Artisan's Tools and one eligible starting Fighter skill.",
                            proficienciesGained: {
                                tools: {
                                    choose: 1,
                                    category: "Artisan's Tools"
                                },
                                skills: {
                                    choose: 1,
                                    source: "Fighter"
                                }
                            }
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Know Your Enemy",
                            description: "Use a Bonus Action to identify a visible creature's immunities, resistances, and vulnerabilities. Recover this ability after a Long Rest or by spending a Superiority Die.",
                            actionType: "Bonus Action",
                            range: 30,
                            uses: 1,
                            recharge: [
                                "Long Rest",
                                "Superiority Die"
                            ],
                            reveals: [
                                "Immunities",
                                "Resistances",
                                "Vulnerabilities"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Improved Combat Superiority",
                            description: "Upgrade your Superiority Dice from d8s to d10s.",
                            diceType: "d10"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Relentless",
                            description: "Once per turn, activate a maneuver using a free d8 roll rather than consuming a Superiority Die.",
                            freeManeuverDice: "1d8",
                            frequency: "Once per turn"
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Ultimate Combat Superiority",
                            description: "Upgrade your normal Superiority Dice from d10s to d12s.",
                            diceType: "d12"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Champion",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Improved Critical",
                            description: "Weapon attacks and Unarmed Strikes score Critical Hits on natural attack rolls of 19 or 20.",
                            criticalHitRange: [19, 20]
                        },
                        {
                            skillName: "Remarkable Athlete",
                            description: "Gain Advantage on Initiative rolls and Athletics checks. Immediately after scoring a Critical Hit, move up to half your Speed without provoking Opportunity Attacks.",
                            advantageOn: [
                                "Initiative",
                                "Athletics"
                            ],
                            criticalHitMovement: "speed / 2",
                            provokesOpportunityAttacks: false
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Additional Fighting Style",
                            description: "Select one additional eligible Fighting Style feat.",
                            additionalFightingStyles: 1
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Heroic Warrior",
                            description: "At the beginning of each of your combat turns, gain Heroic Inspiration if you do not already possess it.",
                            trigger: "Start of Combat Turn",
                            requiresNoHeroicInspiration: true
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Superior Critical",
                            description: "Expand your Critical Hit range to natural attack rolls of 18, 19, or 20 for weapon attacks and Unarmed Strikes.",
                            criticalHitRange: [18, 19, 20]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Survivor",
                            description: "Gain exceptional survivability and the ability to recover from severe injuries during combat.",
                            effects: [
                                {
                                    effectName: "Defy Death",
                                    description: "Gain Advantage on Death Saving Throws. Natural rolls of 18 or 19 receive the same benefit as a natural 20.",
                                    deathSavingThrowAdvantage: true,
                                    recoveryRolls: [18, 19, 20]
                                },
                                {
                                    effectName: "Heroic Rally",
                                    description: "At the beginning of your turn, regain Hit Points when Bloodied and still above zero Hit Points.",
                                    healing: "5 + CONModifier",
                                    requiresBloodied: true,
                                    minimumHitPoints: 1,
                                    trigger: "Start of Turn"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Eldritch Knight",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            spellcasting: {
                castingType: "One-Third",
                spellSource: "Wizard",
                spellSaveDC: "8 + proficiencyBonus + INTModifier",
                spellAttackBonus: "proficiencyBonus + INTModifier",
                spellcastingFocus: ["Arcane Focus"],
                preparationType: "Prepared",
                changePreparedSpells: "Fighter Level Up",
                maximumSpellReplacements: 1,
                recoverSpellSlots: "Long Rest",
                schoolRestrictions: [],
                multiclassingContribution: "Math.floor(fighterLevel / 3)"
            },
            spellSlots: {
                castingType: "oneThird",
                slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                recovery: "Long Rest",
                levels: [
                    { levelRequired: 3, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 5, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 6, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 7, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 8, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 9, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 10, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 11, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 12, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 13, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 14, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 15, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 16, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 17, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 18, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 19, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
                    { levelRequired: 20, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] }
                ]
            },
            progression: [
                { level: 3, cantrips: 2, preparedSpells: 3 },
                { level: 4, cantrips: 2, preparedSpells: 4 },
                { level: 5, cantrips: 2, preparedSpells: 4 },
                { level: 6, cantrips: 2, preparedSpells: 4 },
                { level: 7, cantrips: 2, preparedSpells: 5 },
                { level: 8, cantrips: 2, preparedSpells: 6 },
                { level: 9, cantrips: 2, preparedSpells: 6 },
                { level: 10, cantrips: 3, preparedSpells: 7 },
                { level: 11, cantrips: 3, preparedSpells: 8 },
                { level: 12, cantrips: 3, preparedSpells: 8 },
                { level: 13, cantrips: 3, preparedSpells: 9 },
                { level: 14, cantrips: 3, preparedSpells: 10 },
                { level: 15, cantrips: 3, preparedSpells: 10 },
                { level: 16, cantrips: 3, preparedSpells: 11 },
                { level: 17, cantrips: 3, preparedSpells: 11 },
                { level: 18, cantrips: 3, preparedSpells: 11 },
                { level: 19, cantrips: 3, preparedSpells: 12 },
                { level: 20, cantrips: 3, preparedSpells: 13 }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Spellcasting",
                            description: "Learn Wizard cantrips and prepare Wizard spells using Intelligence. Start with two cantrips and three first-level spells. Learn additional spells according to the subclass progression table, without restrictions on spell schools.",
                            startingCantrips: 2,
                            startingPreparedSpells: 3,
                            spellSource: "Wizard",
                            recommendedCantrips: [
                                "Ray of Frost",
                                "Shocking Grasp"
                            ],
                            recommendedSpells: [
                                "Burning Hands",
                                "Jump",
                                "Shield"
                            ]
                        },
                        {
                            skillName: "War Bond",
                            description: "Perform a one-hour ritual to magically bond with a weapon. A bonded weapon cannot be taken from you through disarming unless you are Incapacitated. Summon one bonded weapon into your hand using a Bonus Action if it exists on the same plane.",
                            ritualDuration: "1 hour",
                            maximumBondedWeapons: 2,
                            summonActionType: "Bonus Action",
                            summonRestriction: "Same Plane",
                            preventsDisarming: true
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "War Magic",
                            description: "During your Attack action, replace one attack with a Wizard cantrip that normally requires an action to cast.",
                            replaceAttacks: 1,
                            maximumSpellLevel: 0,
                            requiredCastingTime: "Action"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Eldritch Strike",
                            description: "After hitting a creature with a weapon, impose Disadvantage on its next saving throw against a spell you cast before your next turn ends.",
                            trigger: "Successful Weapon Attack",
                            savingThrowDisadvantage: true,
                            duration: "Until end of next turn"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Arcane Charge",
                            description: "When activating Action Surge, teleport to a visible, unoccupied location within 30 feet either before or after the extra action.",
                            teleportDistance: 30,
                            trigger: "Action Surge",
                            timing: [
                                "Before Additional Action",
                                "After Additional Action"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Improved War Magic",
                            description: "Replace two attacks during your Attack action with casting a first-level or second-level Wizard spell that normally requires an action.",
                            replaceAttacks: 2,
                            eligibleSpellLevels: [1, 2],
                            requiredCastingTime: "Action"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Psi Warrior",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Psionic Power",
                            description: "Gain a pool of Psionic Energy Dice that fuel telekinetic abilities. Recover one die after a Short Rest and all dice after a Long Rest.",
                            savingThrowDC: "8 + proficiencyBonus + INTModifier",
                            recovery: {
                                shortRest: 1,
                                longRest: "All"
                            },
                            scaling: [
                                {
                                    levelRequired: 3,
                                    diceCount: 4,
                                    diceType: "d6"
                                },
                                {
                                    levelRequired: 5,
                                    diceCount: 6,
                                    diceType: "d8"
                                },
                                {
                                    levelRequired: 9,
                                    diceCount: 8,
                                    diceType: "d8"
                                },
                                {
                                    levelRequired: 11,
                                    diceCount: 8,
                                    diceType: "d10"
                                },
                                {
                                    levelRequired: 13,
                                    diceCount: 10,
                                    diceType: "d10"
                                },
                                {
                                    levelRequired: 17,
                                    diceCount: 12,
                                    diceType: "d12"
                                }
                            ],
                            options: [
                                {
                                    optionName: "Protective Field",
                                    description: "When you or a visible creature within 30 feet receives damage, spend one Psionic Energy Die and use a Reaction to reduce the damage.",
                                    actionType: "Reaction",
                                    range: 30,
                                    psionicDiceCost: 1,
                                    damageReduction: "max(1, psionicEnergyDie + INTModifier)"
                                },
                                {
                                    optionName: "Psionic Strike",
                                    description: "Once during each of your turns, spend a Psionic Energy Die after damaging a target within 30 feet with a weapon attack to inflict additional Force damage.",
                                    range: 30,
                                    damageType: "Force",
                                    damage: "psionicEnergyDie + INTModifier",
                                    psionicDiceCost: 1,
                                    frequency: "Once per turn"
                                },
                                {
                                    optionName: "Telekinetic Movement",
                                    description: "Use a Magic action to move a loose Large or smaller object or another willing creature up to 30 feet. Tiny objects may instead be moved to or from your hand.",
                                    actionType: "Magic",
                                    range: 30,
                                    movement: 30,
                                    maximumObjectSize: "Large",
                                    uses: 1,
                                    recharge: [
                                        "Short Rest",
                                        "Long Rest",
                                        "Psionic Energy Die"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Telekinetic Adept",
                            description: "Gain additional psionic movement and battlefield control abilities.",
                            effects: [
                                {
                                    effectName: "Psi-Powered Leap",
                                    description: "Use a Bonus Action to gain a flying speed equal to twice your normal Speed until your current turn ends.",
                                    actionType: "Bonus Action",
                                    flyingSpeed: "2 * speed",
                                    duration: "Until end of current turn",
                                    uses: 1,
                                    recharge: [
                                        "Short Rest",
                                        "Long Rest",
                                        "Psionic Energy Die"
                                    ]
                                },
                                {
                                    effectName: "Telekinetic Thrust",
                                    description: "After dealing damage through Psionic Strike, force a Strength save. On failure, knock the creature Prone or move it horizontally by up to ten feet.",
                                    savingThrow: "STR",
                                    savingThrowDC: "8 + proficiencyBonus + INTModifier",
                                    pushDistance: 10,
                                    condition: "Prone"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Guarded Mind",
                            description: "Gain Psychic damage Resistance. At the beginning of your turn, spend a Psionic Energy Die to remove effects causing the Charmed or Frightened conditions.",
                            resistances: ["Psychic"],
                            removableConditions: [
                                "Charmed",
                                "Frightened"
                            ],
                            psionicDiceCost: 1,
                            trigger: "Start of Turn"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Bulwark of Force",
                            description: "Use a Bonus Action to grant Half Cover to yourself and selected creatures within 30 feet for up to one minute. The protection ends if you become Incapacitated.",
                            actionType: "Bonus Action",
                            range: 30,
                            maximumTargets: "max(1, INTModifier)",
                            duration: "1 minute",
                            coverType: "Half Cover",
                            uses: 1,
                            recharge: [
                                "Long Rest",
                                "Psionic Energy Die"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Telekinetic Master",
                            description: "Always have Telekinesis prepared and cast it without components or spell slots using Intelligence. While maintaining Concentration on the spell, make one weapon attack as a Bonus Action on each of your turns.",
                            additionalSpells: ["Telekinesis"],
                            spellSlotRequired: false,
                            componentsRequired: false,
                            additionalAttackAction: "Bonus Action",
                            additionalAttacks: 1,
                            uses: 1,
                            recharge: [
                                "Long Rest",
                                "Psionic Energy Die"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Sorrow Knight",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            featureAttribute: "WIS",
            source: {
                book: "D&D Beyond Drops: Shadowfell Secrets",
                publicationYear: 2026,
                publicationMonth: "October",
                ruleset: "2024",
                publisher: "Wizards of the Coast",
                sourceType: "Digital Supplement",
                url: "https://www.dndbeyond.com/subclasses/2902156-sorrow-knight"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Despairing Strikes",
                            description: "Spend a Despairing Strike Die after hitting with a weapon attack to inflict additional Psychic damage and optionally apply a supernatural emotional effect. Expend no more than one die per attack.",
                            damageType: "Psychic",
                            additionalDamage: "despairingStrikeDie",
                            maximumDicePerAttack: 1,
                            savingThrowDC: "8 + proficiencyBonus + WISModifier",
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ],
                            scaling: [
                                {
                                    levelRequired: 3,
                                    diceCount: 3,
                                    diceType: "d8"
                                },
                                {
                                    levelRequired: 10,
                                    diceCount: 4,
                                    diceType: "d10"
                                },
                                {
                                    levelRequired: 15,
                                    diceCount: 5,
                                    diceType: "d12"
                                }
                            ],
                            options: [
                                {
                                    optionName: "Abandoned",
                                    description: "Force an Intelligence saving throw. Failure deafens the target and causes it to regard visible creatures as enemies until your next turn ends.",
                                    savingThrow: "INT",
                                    condition: "Deafened",
                                    duration: "Until end of next turn"
                                },
                                {
                                    optionName: "Dread",
                                    description: "Impose Disadvantage on the target's next saving throw before your next turn begins.",
                                    savingThrowDisadvantage: true,
                                    duration: "Until start of next turn"
                                }
                            ]
                        },
                        {
                            skillName: "Solemn Gaze",
                            description: "Gain enhanced vision in darkness and the supernatural ability to identify another creature's emotional state.",
                            effects: [
                                {
                                    effectName: "Darkvision",
                                    description: "Gain Darkvision out to 60 feet. If you already possess Darkvision, extend its existing range by 60 feet.",
                                    darkvisionRange: 60,
                                    existingDarkvisionIncrease: 60
                                },
                                {
                                    effectName: "Empathetic Inquiry",
                                    description: "Use a Magic action to examine a visible creature's mind within 30 feet. On a failed Wisdom save, discover a prominent emotion affecting the target. A creature that sees you recognizes the intrusion.",
                                    actionType: "Magic",
                                    range: 30,
                                    savingThrow: "WIS",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    uses: "max(1, WISModifier)",
                                    recharge: "Long Rest"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Dreaded Appearance",
                            description: "When using Tactical Shift, replace the normal movement with teleportation. After arriving, optionally manifest nearby creatures' fears, inflicting Psychic damage and frightening selected targets.",
                            trigger: "Tactical Shift",
                            teleportDistance: 30,
                            effects: [
                                {
                                    effectName: "Manifest Fear",
                                    description: "Chosen creatures within ten feet make a Wisdom save. Failure causes damage equal to one Despairing Strike Die and the Frightened condition until your next turn ends. Success halves the damage without imposing the condition.",
                                    radius: 10,
                                    savingThrow: "WIS",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    damageType: "Psychic",
                                    damageDice: "1 * despairingStrikeDie",
                                    condition: "Frightened",
                                    uses: 1,
                                    recharge: [
                                        "Short Rest",
                                        "Long Rest"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Unsettled Strikes",
                            description: "Unlock three additional emotional effects for Despairing Strikes.",
                            options: [
                                {
                                    optionName: "Apathetic",
                                    description: "Force a Wisdom saving throw. Failure incapacitates the target until your next turn begins and restricts its spoken responses to individual words.",
                                    savingThrow: "WIS",
                                    condition: "Incapacitated",
                                    duration: "Until start of next turn"
                                },
                                {
                                    optionName: "Lost",
                                    description: "Force a Charisma saving throw. Failure blinds the target and reduces its Speed to zero. Success instead halves the target's Speed. Both outcomes last until its next turn ends.",
                                    savingThrow: "CHA",
                                    condition: "Blinded",
                                    speedOnFailure: 0,
                                    speedMultiplierOnSuccess: 0.5,
                                    duration: "Until end of target's next turn"
                                },
                                {
                                    optionName: "Weary",
                                    description: "Force a Constitution saving throw. Failure imposes one level of Exhaustion, without raising the target above two levels through this effect. Exhaustion inflicted this way expires at the end of your next turn.",
                                    savingThrow: "CON",
                                    exhaustionLevels: 1,
                                    maximumExhaustion: 2,
                                    duration: "Until end of next turn"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Grim Constitution",
                            description: "Gain Resistance to Necrotic and Psychic damage. When an effect would reduce your maximum Hit Points, attempt a Constitution save to prevent the reduction. The DC increases after repeated attempts and resets after resting.",
                            resistances: [
                                "Necrotic",
                                "Psychic"
                            ],
                            savingThrow: "CON",
                            initialSavingThrowDC: 15,
                            subsequentDCIncrease: 5,
                            resetSavingThrowDC: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Grieving Mantle",
                            description: "When activating Action Surge, attune yourself to Shadowfell energy for up to one minute. The effect ends early if you become Incapacitated.",
                            trigger: "Action Surge",
                            duration: "1 minute",
                            effects: [
                                {
                                    effectName: "Shade Form",
                                    description: "When hit by an attack roll, use your Reaction to negate all damage from that attack.",
                                    actionType: "Reaction",
                                    resultingDamage: 0
                                },
                                {
                                    effectName: "Unwavering Resolve",
                                    description: "Become immune to Charmed and Frightened. Remove either condition if present when activating Grieving Mantle.",
                                    conditionImmunities: [
                                        "Charmed",
                                        "Frightened"
                                    ],
                                    removesExistingConditions: true
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    descriptionStatus: "Mechanical summaries of official revised features."
} , {
    id: "monk",
    className: "Monk",
    classOrigin: "Official",
    ruleset: "2024",
    hitDice: 8,
    primaryAttributes: ["DEX", "WIS"],
    officialPrimaryAttributes: ["DEX", "WIS"],
    spellAttribute: null,
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        publisher: "Wizards of the Coast",
        ruleset: "2024",
        url: "https://www.dndbeyond.com/sources/dnd/phb-2024"
    },
    hitPoints: {
        levelOneBase: 8,
        higherLevelFixed: 5,
        constitutionModifierAddedEachLevel: true
    },
    proficiencies: {
        savingThrows: ["STR", "DEX"],
        armor: [],
        weapons: [
            "Simple",
            "Martial Melee with Light Property"
        ],
        tools: {
            choose: 1,
            options: [
                "Artisan's Tools",
                "Musical Instrument"
            ]
        },
        skills: {
            choose: 2,
            options: [
                "Acrobatics",
                "Athletics",
                "History",
                "Insight",
                "Religion",
                "Stealth"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Spear",
                    "5 Daggers",
                    "Artisan's Tools or Musical Instrument",
                    "Explorer's Pack",
                    "11 GP"
                ]
            },
            {
                optionId: "B",
                goldGP: 50
            }
        ]
    },
    multiclassing: {
        requirements: {
            DEX: 13,
            WIS: 13
        },
        proficienciesGained: [],
        spellSlotContribution: "none unless a spellcasting subclass applies"
    },
    spellcasting: null,
    spellSlots: {
        castingType: "none",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: null,
        levels: [
            { levelRequired: 1, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] }
        ]
    },
    progression: [
        {
            level: 1,
            proficiencyBonus: 2,
            hitDiceCount: 1,
            focusPoints: 0,
            martialArtsDie: 6,
            unarmoredMovementFeet: 0,
            attacksPerAction: 1,
            flurryOfBlowsAttacks: 0,
            subclassFeature: false
        },
        {
            level: 2,
            proficiencyBonus: 2,
            hitDiceCount: 2,
            focusPoints: 2,
            martialArtsDie: 6,
            unarmoredMovementFeet: 10,
            attacksPerAction: 1,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 3,
            proficiencyBonus: 2,
            hitDiceCount: 3,
            focusPoints: 3,
            martialArtsDie: 6,
            unarmoredMovementFeet: 10,
            attacksPerAction: 1,
            flurryOfBlowsAttacks: 2,
            subclassFeature: true
        },
        {
            level: 4,
            proficiencyBonus: 2,
            hitDiceCount: 4,
            focusPoints: 4,
            martialArtsDie: 6,
            unarmoredMovementFeet: 10,
            attacksPerAction: 1,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 5,
            proficiencyBonus: 3,
            hitDiceCount: 5,
            focusPoints: 5,
            martialArtsDie: 8,
            unarmoredMovementFeet: 10,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 6,
            proficiencyBonus: 3,
            hitDiceCount: 6,
            focusPoints: 6,
            martialArtsDie: 8,
            unarmoredMovementFeet: 15,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 2,
            subclassFeature: true
        },
        {
            level: 7,
            proficiencyBonus: 3,
            hitDiceCount: 7,
            focusPoints: 7,
            martialArtsDie: 8,
            unarmoredMovementFeet: 15,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 8,
            proficiencyBonus: 3,
            hitDiceCount: 8,
            focusPoints: 8,
            martialArtsDie: 8,
            unarmoredMovementFeet: 15,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 9,
            proficiencyBonus: 4,
            hitDiceCount: 9,
            focusPoints: 9,
            martialArtsDie: 8,
            unarmoredMovementFeet: 15,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 2,
            subclassFeature: false
        },
        {
            level: 10,
            proficiencyBonus: 4,
            hitDiceCount: 10,
            focusPoints: 10,
            martialArtsDie: 8,
            unarmoredMovementFeet: 20,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 11,
            proficiencyBonus: 4,
            hitDiceCount: 11,
            focusPoints: 11,
            martialArtsDie: 10,
            unarmoredMovementFeet: 20,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: true
        },
        {
            level: 12,
            proficiencyBonus: 4,
            hitDiceCount: 12,
            focusPoints: 12,
            martialArtsDie: 10,
            unarmoredMovementFeet: 20,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 13,
            proficiencyBonus: 5,
            hitDiceCount: 13,
            focusPoints: 13,
            martialArtsDie: 10,
            unarmoredMovementFeet: 20,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 14,
            proficiencyBonus: 5,
            hitDiceCount: 14,
            focusPoints: 14,
            martialArtsDie: 10,
            unarmoredMovementFeet: 25,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 15,
            proficiencyBonus: 5,
            hitDiceCount: 15,
            focusPoints: 15,
            martialArtsDie: 10,
            unarmoredMovementFeet: 25,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 16,
            proficiencyBonus: 5,
            hitDiceCount: 16,
            focusPoints: 16,
            martialArtsDie: 10,
            unarmoredMovementFeet: 25,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 17,
            proficiencyBonus: 6,
            hitDiceCount: 17,
            focusPoints: 17,
            martialArtsDie: 12,
            unarmoredMovementFeet: 25,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: true
        },
        {
            level: 18,
            proficiencyBonus: 6,
            hitDiceCount: 18,
            focusPoints: 18,
            martialArtsDie: 12,
            unarmoredMovementFeet: 30,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 19,
            proficiencyBonus: 6,
            hitDiceCount: 19,
            focusPoints: 19,
            martialArtsDie: 12,
            unarmoredMovementFeet: 30,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        },
        {
            level: 20,
            proficiencyBonus: 6,
            hitDiceCount: 20,
            focusPoints: 20,
            martialArtsDie: 12,
            unarmoredMovementFeet: 30,
            attacksPerAction: 2,
            flurryOfBlowsAttacks: 3,
            subclassFeature: false
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Martial Arts",
                    description: "Gain specialized combat abilities while unarmed or wielding only Monk weapons without armor or a shield.",
                    requiresUnarmored: true,
                    prohibitsShield: true,
                    monkWeapons: [
                        "Simple Melee Weapons",
                        "Martial Melee Weapons with Light Property"
                    ],
                    effects: [
                        {
                            effectName: "Bonus Unarmed Strike",
                            description: "Make one Unarmed Strike using a Bonus Action.",
                            actionType: "Bonus Action",
                            attacks: 1
                        },
                        {
                            effectName: "Martial Arts Die",
                            description: "Replace the normal damage die of an Unarmed Strike or Monk weapon with your Martial Arts die.",
                            scaling: [
                                {
                                    levelRequired: 1,
                                    diceType: "d6"
                                },
                                {
                                    levelRequired: 5,
                                    diceType: "d8"
                                },
                                {
                                    levelRequired: 11,
                                    diceType: "d10"
                                },
                                {
                                    levelRequired: 17,
                                    diceType: "d12"
                                }
                            ]
                        },
                        {
                            effectName: "Dexterous Attacks",
                            description: "Use Dexterity instead of Strength for Monk weapon and Unarmed Strike attack rolls, damage rolls, and the saving throw DC of Unarmed Strike Grapple and Shove options.",
                            attackAttribute: "DEX",
                            damageAttribute: "DEX",
                            grappleSaveDC: "8 + proficiencyBonus + DEXModifier",
                            shoveSaveDC: "8 + proficiencyBonus + DEXModifier"
                        }
                    ]
                },
                {
                    skillName: "Unarmored Defense",
                    description: "Calculate Armor Class using Dexterity and Wisdom while not wearing armor or wielding a shield.",
                    armorClass: "10 + DEXModifier + WISModifier",
                    requiresUnarmored: true,
                    prohibitsShield: true
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Monk's Focus",
                    description: "Access a pool of Focus Points equal to your Monk level. These points fuel supernatural martial abilities and recover after a Short or Long Rest.",
                    maximumFocusPoints: "monkLevel",
                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                    recharge: [
                        "Short Rest",
                        "Long Rest"
                    ],
                    options: [
                        {
                            optionName: "Flurry of Blows",
                            description: "Spend one Focus Point to make two Unarmed Strikes using a Bonus Action.",
                            actionType: "Bonus Action",
                            focusPointCost: 1,
                            attacks: 2
                        },
                        {
                            optionName: "Patient Defense",
                            description: "Disengage using a Bonus Action without spending Focus. Alternatively, spend one Focus Point to Disengage and Dodge together.",
                            actionType: "Bonus Action",
                            freeActions: ["Disengage"],
                            focusPointCost: 1,
                            enhancedActions: [
                                "Disengage",
                                "Dodge"
                            ]
                        },
                        {
                            optionName: "Step of the Wind",
                            description: "Dash using a Bonus Action without spending Focus. Alternatively, spend one Focus Point to Dash and Disengage together while doubling your jumping distance for the current turn.",
                            actionType: "Bonus Action",
                            freeActions: ["Dash"],
                            focusPointCost: 1,
                            enhancedActions: [
                                "Dash",
                                "Disengage"
                            ],
                            enhancedJumpMultiplier: 2
                        }
                    ]
                },
                {
                    skillName: "Unarmored Movement",
                    description: "Increase your movement Speed while not wearing armor or wielding a shield.",
                    requiresUnarmored: true,
                    prohibitsShield: true,
                    scaling: [
                        {
                            levelRequired: 2,
                            additionalSpeed: 10
                        },
                        {
                            levelRequired: 6,
                            additionalSpeed: 15
                        },
                        {
                            levelRequired: 10,
                            additionalSpeed: 20
                        },
                        {
                            levelRequired: 14,
                            additionalSpeed: 25
                        },
                        {
                            levelRequired: 18,
                            additionalSpeed: 30
                        }
                    ]
                },
                {
                    skillName: "Uncanny Metabolism",
                    description: "When rolling Initiative, recover all expended Focus Points and restore Hit Points equal to your Monk level plus one roll of your Martial Arts die.",
                    trigger: "Roll Initiative",
                    focusPointsRestored: "All",
                    healing: "monkLevel + martialArtsDieRoll",
                    uses: 1,
                    recharge: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Deflect Attacks",
                    description: "When struck by an attack containing Bludgeoning, Piercing, or Slashing damage, use a Reaction to reduce its total damage. If the damage becomes zero, spend one Focus Point to redirect the attack's energy.",
                    actionType: "Reaction",
                    eligibleDamageTypes: [
                        "Bludgeoning",
                        "Piercing",
                        "Slashing"
                    ],
                    damageReduction: "1d10 + DEXModifier + monkLevel",
                    redirectAttack: {
                        focusPointCost: 1,
                        requiresZeroDamage: true,
                        meleeTargetRange: 5,
                        rangedTargetRange: 60,
                        savingThrow: "DEX",
                        savingThrowDC: "8 + proficiencyBonus + WISModifier",
                        damage: "2 * martialArtsDie + DEXModifier",
                        damageType: "Original Attack Damage Type",
                        damageOnSuccessfulSave: 0
                    }
                },
                {
                    skillName: "Monk Subclass",
                    description: "Choose a monastic specialization. Gain its associated subclass features at Monk levels 3, 6, 11, and 17."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another feat for which you qualify."
                },
                {
                    skillName: "Slow Fall",
                    description: "Use a Reaction while falling to reduce the resulting fall damage by five times your Monk level.",
                    actionType: "Reaction",
                    damageReduction: "5 * monkLevel"
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Extra Attack",
                    description: "Make two attacks whenever you take the Attack action during your turn.",
                    attacksPerAction: 2
                },
                {
                    skillName: "Stunning Strike",
                    description: "Once per turn, after hitting with a Monk weapon or Unarmed Strike, spend one Focus Point to force the target to make a Constitution saving throw.",
                    focusPointCost: 1,
                    frequency: "Once per turn",
                    savingThrow: "CON",
                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                    failedSave: {
                        condition: "Stunned",
                        duration: "Until start of next Monk turn"
                    },
                    successfulSave: {
                        speedMultiplier: 0.5,
                        grantsAdvantageOnNextAttack: true,
                        duration: "Until start of next Monk turn"
                    }
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Empowered Strikes",
                    description: "Choose to deal Force damage instead of the normal damage type whenever an Unarmed Strike inflicts damage.",
                    damageTypes: [
                        "Normal Damage Type",
                        "Force"
                    ]
                }
            ]
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Evasion",
                    description: "When a Dexterity saving throw normally reduces incoming damage by half, take no damage on success and half damage on failure. This feature cannot function while you are Incapacitated.",
                    savingThrow: "DEX",
                    requiresHalfDamageSave: true,
                    successfulSaveDamageMultiplier: 0,
                    failedSaveDamageMultiplier: 0.5,
                    disabledConditions: ["Incapacitated"]
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Acrobatic Movement",
                    description: "While unarmored and without a shield, move across liquids and along vertical surfaces during your turn without falling during that movement.",
                    requiresUnarmored: true,
                    prohibitsShield: true,
                    canMoveAcrossLiquids: true,
                    canMoveAlongVerticalSurfaces: true
                }
            ]
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Heightened Focus",
                    description: "Upgrade the three fundamental abilities granted by Monk's Focus.",
                    effects: [
                        {
                            effectName: "Improved Flurry of Blows",
                            description: "Make three Unarmed Strikes instead of two when activating Flurry of Blows.",
                            attacks: 3,
                            focusPointCost: 1
                        },
                        {
                            effectName: "Improved Patient Defense",
                            description: "When spending a Focus Point on Patient Defense, gain Temporary Hit Points equal to two rolls of your Martial Arts die.",
                            temporaryHitPoints: "2 * martialArtsDie",
                            focusPointCost: 1
                        },
                        {
                            effectName: "Improved Step of the Wind",
                            description: "When spending a Focus Point on Step of the Wind, move one willing creature within five feet alongside you until your turn ends. That creature must be Large or smaller and does not provoke Opportunity Attacks through this movement.",
                            additionalTargets: 1,
                            targetRange: 5,
                            maximumTargetSize: "Large",
                            targetProvokesOpportunityAttacks: false,
                            focusPointCost: 1
                        }
                    ]
                },
                {
                    skillName: "Self-Restoration",
                    description: "At the end of each turn, remove one eligible condition from yourself. You also no longer accumulate Exhaustion from going without food or water.",
                    trigger: "End of Turn",
                    maximumConditionsRemoved: 1,
                    removableConditions: [
                        "Charmed",
                        "Frightened",
                        "Poisoned"
                    ],
                    starvationExhaustionImmune: true,
                    dehydrationExhaustionImmune: true
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: [
                {
                    skillName: "Deflect Energy",
                    description: "Expand Deflect Attacks to protect against attacks that inflict any damage type.",
                    strengthensFeature: "Deflect Attacks",
                    eligibleDamageTypes: ["All"]
                }
            ]
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Disciplined Survivor",
                    description: "Gain proficiency in all six ability saving throws. After failing a saving throw, spend one Focus Point to reroll it and accept the new result.",
                    savingThrowProficiencies: [
                        "STR",
                        "DEX",
                        "CON",
                        "INT",
                        "WIS",
                        "CHA"
                    ],
                    savingThrowRerollCost: 1,
                    mustUseNewRoll: true
                }
            ]
        },
        {
            levelRequired: 15,
            skills: [
                {
                    skillName: "Perfect Focus",
                    description: "When rolling Initiative with fewer than four Focus Points, restore enough points to reach four unless you activate Uncanny Metabolism.",
                    trigger: "Roll Initiative",
                    minimumFocusPoints: 4,
                    incompatibleFeature: "Uncanny Metabolism"
                }
            ]
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Superior Defense",
                    description: "At the beginning of your turn, spend three Focus Points to gain Resistance to all damage except Force for up to one minute. Becoming Incapacitated prematurely ends this protection.",
                    trigger: "Start of Turn",
                    focusPointCost: 3,
                    duration: "1 minute",
                    resistances: [
                        "Acid",
                        "Bludgeoning",
                        "Cold",
                        "Fire",
                        "Lightning",
                        "Necrotic",
                        "Piercing",
                        "Poison",
                        "Psychic",
                        "Radiant",
                        "Slashing",
                        "Thunder"
                    ],
                    excludedDamageTypes: ["Force"],
                    endsEarlyWhen: [
                        "Incapacitated"
                    ]
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Choose an Epic Boon feat or another feat for which you qualify."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Body and Mind",
                    description: "Increase your Dexterity and Wisdom scores by four each, allowing both attributes to reach a maximum of 25.",
                    attributeIncreases: {
                        DEX: 4,
                        WIS: 4
                    },
                    attributeMaximums: {
                        DEX: 25,
                        WIS: 25
                    }
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Warrior of Mercy",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            featureAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Implements of Mercy",
                            description: "Gain medical knowledge and training in restorative techniques.",
                            proficienciesGained: {
                                skills: [
                                    "Insight",
                                    "Medicine"
                                ],
                                tools: [
                                    "Herbalism Kit"
                                ]
                            }
                        },
                        {
                            skillName: "Hand of Healing",
                            description: "Use a Magic action and one Focus Point to touch a creature and restore its Hit Points. Alternatively, replace one Flurry of Blows attack with this healing without spending an additional Focus Point.",
                            actionType: "Magic",
                            range: "Touch",
                            focusPointCost: 1,
                            healing: "martialArtsDieRoll + WISModifier",
                            flurryOfBlowsAlternative: {
                                replaceAttacks: 1,
                                additionalFocusPointCost: 0
                            }
                        },
                        {
                            skillName: "Hand of Harm",
                            description: "Once per turn, after damaging a creature with an Unarmed Strike, spend one Focus Point to inflict additional Necrotic damage.",
                            focusPointCost: 1,
                            damage: "martialArtsDieRoll + WISModifier",
                            damageType: "Necrotic",
                            frequency: "Once per turn"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Physician's Touch",
                            description: "Improve the restorative and harmful capabilities of Hand of Healing and Hand of Harm.",
                            effects: [
                                {
                                    effectName: "Improved Hand of Healing",
                                    description: "When healing a creature using Hand of Healing, remove one eligible condition from that creature.",
                                    maximumConditionsRemoved: 1,
                                    removableConditions: [
                                        "Blinded",
                                        "Deafened",
                                        "Paralyzed",
                                        "Poisoned",
                                        "Stunned"
                                    ]
                                },
                                {
                                    effectName: "Improved Hand of Harm",
                                    description: "When using Hand of Harm, optionally inflict the Poisoned condition on the target until your next turn ends.",
                                    condition: "Poisoned",
                                    duration: "Until end of next turn",
                                    savingThrowRequired: false
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Flurry of Healing and Harm",
                            description: "During Flurry of Blows, replace any of its Unarmed Strikes with Hand of Healing or apply Hand of Harm to a successful strike without additional Focus Point expenditure. Hand of Harm retains its once-per-turn limit.",
                            additionalFocusPointCost: 0,
                            maximumHandOfHarmUsesPerTurn: 1,
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Hand of Ultimate Mercy",
                            description: "Use a Magic action and five Focus Points to resurrect a creature whose death occurred within the previous 24 hours. Restore Hit Points and remove specified conditions that affected it when it died.",
                            actionType: "Magic",
                            range: "Touch",
                            focusPointCost: 5,
                            maximumTimeDead: "24 hours",
                            healing: "4d10 + WISModifier",
                            removedConditions: [
                                "Blinded",
                                "Deafened",
                                "Paralyzed",
                                "Poisoned",
                                "Stunned"
                            ],
                            uses: 1,
                            recharge: "Long Rest"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Warrior of Mystic Brews",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            featureAttribute: "WIS",
            source: {
                book: "Dungeons & Dragons: World of Warcraft",
                publicationYear: 2026,
                ruleset: "2024",
                publisher: "Wizards of the Coast",
                sourceType: "Universes Beyond",
                url: "https://www.dndbeyond.com/sources/dnd/wow"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Bonus Proficiencies",
                            description: "Gain proficiency in Performance and Brewer's Supplies. If already proficient in Performance, select another eligible starting Monk skill.",
                            proficienciesGained: {
                                skills: ["Performance"],
                                tools: ["Brewer's Supplies"]
                            }
                        },
                        {
                            skillName: "Drunken Technique",
                            description: "When spending a Focus Point on Patient Defense, increase your Speed by ten feet until your turn ends and make one Unarmed Strike after the Bonus Action.",
                            trigger: "Enhanced Patient Defense",
                            additionalSpeed: 10,
                            additionalAttacks: 1,
                            duration: "Until end of current turn"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Tipsy Sway",
                            description: "Gain unpredictable defensive movements and the ability to redirect missed attacks.",
                            effects: [
                                {
                                    effectName: "Leap to Your Feet",
                                    description: "Stand up from the Prone condition by spending only five feet of movement.",
                                    standingMovementCost: 5
                                },
                                {
                                    effectName: "Redirect Attack",
                                    description: "When an enemy misses you with a melee attack, use a Reaction and one Focus Point to redirect the successful hit to another visible creature within five feet of yourself, excluding the original attacker.",
                                    actionType: "Reaction",
                                    focusPointCost: 1,
                                    range: 5
                                }
                            ]
                        },
                        {
                            skillName: "Mystic Brew",
                            description: "Use Brewer's Supplies after a Short or Long Rest to produce a magical beverage. Drinking it takes one minute and grants a selected supernatural effect for one hour. Expend one Focus Point during creation to extend that duration to eight hours.",
                            requiredTool: "Brewer's Supplies",
                            beveragesCreated: 1,
                            drinkingTime: "1 minute",
                            duration: "1 hour",
                            enhancedDuration: "8 hours",
                            enhancementFocusPointCost: 1,
                            maximumActiveBeverages: 1,
                            selfOnly: true,
                            recharge: [
                                "Short Rest",
                                "Long Rest"
                            ],
                            options: [
                                {
                                    optionName: "Cinnamon Dragon",
                                    description: "Use a Magic action to exhale elemental energy in a 30-foot cone. Creatures that fail a Dexterity save receive Fire damage and become Poisoned until their next turn ends. Success halves the damage.",
                                    actionType: "Magic",
                                    area: {
                                        shape: "Cone",
                                        size: 30
                                    },
                                    damage: "4 * martialArtsDie",
                                    damageType: "Fire",
                                    savingThrow: "DEX",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    condition: "Poisoned"
                                },
                                {
                                    optionName: "Heavenly Spirit",
                                    description: "Choose two eligible damage types and gain Resistance to both for the beverage's duration.",
                                    choose: 2,
                                    resistances: [
                                        "Cold",
                                        "Necrotic",
                                        "Psychic",
                                        "Radiant"
                                    ]
                                },
                                {
                                    optionName: "Refreshing Dip",
                                    description: "Gain a pool of Martial Arts dice. Whenever you receive healing, consume one available die to increase the healing received.",
                                    dicePool: "WISModifier + Math.floor(monkLevel / 2)",
                                    diceType: "martialArtsDie",
                                    additionalHealing: "martialArtsDieRoll"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Wizened Brewer",
                            description: "Unlock three additional options for Mystic Brew.",
                            options: [
                                {
                                    optionName: "Blue Lightning",
                                    description: "When taking a Reaction that does not involve an Opportunity Attack or spellcasting, make one Unarmed Strike as part of that Reaction.",
                                    additionalAttacks: 1,
                                    excludedReactions: [
                                        "Opportunity Attack",
                                        "Spellcasting"
                                    ]
                                },
                                {
                                    optionName: "Drunkard's Luck",
                                    description: "Gain Heroic Inspiration if you lack it. You may also obtain it when making an ability check or saving throw without Heroic Inspiration.",
                                    grantsHeroicInspiration: true,
                                    additionalTriggers: [
                                        "Ability Check",
                                        "Saving Throw"
                                    ]
                                },
                                {
                                    optionName: "Stumbling Monk",
                                    description: "After using another Bonus Action, immediately activate Patient Defense without requiring a separate Bonus Action.",
                                    additionalFeature: "Patient Defense"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Master Brewer",
                            description: "Combine two different Mystic Brew options into a single magical beverage and receive both sets of benefits simultaneously.",
                            maximumCombinedEffects: 2
                        },
                        {
                            skillName: "Intoxicated Frenzy",
                            description: "Immediately after Patient Defense, move up to your Speed. Make an Unarmed Strike against each chosen creature approached within five feet, with no more than one strike against each creature per turn. Successful attacks force Dexterity saves against falling Prone.",
                            trigger: "Patient Defense",
                            movement: "speed",
                            attackRange: 5,
                            maximumAttacksPerTargetPerTurn: 1,
                            savingThrow: "DEX",
                            savingThrowDC: "8 + proficiencyBonus + WISModifier",
                            condition: "Prone"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Warrior of Shadow",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Shadow Arts",
                            description: "Harness supernatural darkness and illusion.",
                            effects: [
                                {
                                    effectName: "Darkness",
                                    description: "Spend one Focus Point to cast Darkness without spell components. See normally within darkness created through this feature and reposition its area within 60 feet at the beginning of each turn.",
                                    spellName: "Darkness",
                                    focusPointCost: 1,
                                    componentsRequired: false,
                                    canSeeThroughOwnDarkness: true,
                                    repositionRange: 60,
                                    repositionTrigger: "Start of Turn"
                                },
                                {
                                    effectName: "Darkvision",
                                    description: "Gain Darkvision within 60 feet or increase existing Darkvision by 60 feet.",
                                    darkvisionRange: 60,
                                    existingDarkvisionIncrease: 60
                                },
                                {
                                    effectName: "Shadowy Figments",
                                    description: "Learn Minor Illusion using Wisdom as your spellcasting attribute.",
                                    additionalCantrips: [
                                        "Minor Illusion"
                                    ],
                                    spellAttribute: "WIS"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Shadow Step",
                            description: "While entirely within Dim Light or Darkness, use a Bonus Action to teleport to a visible, unoccupied location within 60 feet that also has Dim Light or Darkness. Gain Advantage on your next melee attack before the turn ends.",
                            actionType: "Bonus Action",
                            teleportDistance: 60,
                            focusPointCost: 0,
                            allowableLighting: [
                                "Dim Light",
                                "Darkness"
                            ],
                            requiresMatchingDestinationLighting: true,
                            advantageOnNextMeleeAttack: true
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Improved Shadow Step",
                            description: "Spend one Focus Point when activating Shadow Step to bypass the lighting requirements. As part of the same Bonus Action, make an Unarmed Strike immediately after teleportation.",
                            focusPointCost: 1,
                            removesLightingRestrictions: true,
                            additionalUnarmedStrikes: 1
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Cloak of Shadows",
                            description: "While entirely within Dim Light or Darkness, spend three Focus Points as a Magic action to envelop yourself in supernatural shadows.",
                            actionType: "Magic",
                            focusPointCost: 3,
                            duration: "1 minute",
                            allowableLighting: [
                                "Dim Light",
                                "Darkness"
                            ],
                            endsEarlyWhen: [
                                "Incapacitated",
                                "End Turn in Bright Light"
                            ],
                            effects: [
                                {
                                    effectName: "Invisibility",
                                    description: "Gain the Invisible condition.",
                                    condition: "Invisible"
                                },
                                {
                                    effectName: "Partially Incorporeal",
                                    description: "Move through occupied spaces as Difficult Terrain. Ending your turn in an occupied space returns you to your last unoccupied space.",
                                    canMoveThroughOccupiedSpaces: true,
                                    movementTerrainType: "Difficult Terrain"
                                },
                                {
                                    effectName: "Shadow Flurry",
                                    description: "Activate Flurry of Blows without spending Focus Points.",
                                    flurryOfBlowsFocusPointCost: 0
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Warrior of the Elements",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Elemental Attunement",
                            description: "At the beginning of your turn, spend one Focus Point to channel elemental energy through your body for up to ten minutes.",
                            trigger: "Start of Turn",
                            focusPointCost: 1,
                            duration: "10 minutes",
                            endsEarlyWhen: [
                                "Incapacitated"
                            ],
                            effects: [
                                {
                                    effectName: "Reach",
                                    description: "Increase the reach of your Unarmed Strikes by ten feet.",
                                    additionalUnarmedReach: 10
                                },
                                {
                                    effectName: "Elemental Strikes",
                                    description: "Replace your Unarmed Strike's normal damage with one eligible elemental damage type. When inflicting elemental damage this way, optionally force a Strength save to move the target toward or away from yourself.",
                                    damageTypes: [
                                        "Acid",
                                        "Cold",
                                        "Fire",
                                        "Lightning",
                                        "Thunder"
                                    ],
                                    savingThrow: "STR",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    forcedMovement: 10,
                                    movementDirections: [
                                        "Push",
                                        "Pull"
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Manipulate Elements",
                            description: "Learn the Elementalism cantrip using Wisdom as your spellcasting attribute.",
                            additionalCantrips: [
                                "Elementalism"
                            ],
                            spellAttribute: "WIS"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Elemental Burst",
                            description: "Spend two Focus Points as a Magic action to create an elemental explosion. Creatures in the area make Dexterity saves, receiving full damage on failure or half on success.",
                            actionType: "Magic",
                            focusPointCost: 2,
                            range: 120,
                            area: {
                                shape: "Sphere",
                                radius: 20
                            },
                            damage: "3 * martialArtsDie",
                            damageTypes: [
                                "Acid",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Thunder"
                            ],
                            savingThrow: "DEX",
                            savingThrowDC: "8 + proficiencyBonus + WISModifier",
                            successfulSaveDamageMultiplier: 0.5
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Stride of the Elements",
                            description: "While Elemental Attunement is active, gain flying and swimming speeds equal to your normal Speed.",
                            requiresElementalAttunement: true,
                            flyingSpeed: "speed",
                            swimmingSpeed: "speed"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Elemental Epitome",
                            description: "Gain expanded offensive, defensive, and movement benefits while Elemental Attunement remains active.",
                            requiresElementalAttunement: true,
                            effects: [
                                {
                                    effectName: "Damage Resistance",
                                    description: "Gain Resistance to one selected elemental damage type. Change the selected Resistance at the beginning of each turn.",
                                    choose: 1,
                                    resistances: [
                                        "Acid",
                                        "Cold",
                                        "Fire",
                                        "Lightning",
                                        "Thunder"
                                    ],
                                    changeSelection: "Start of Turn"
                                },
                                {
                                    effectName: "Destructive Stride",
                                    description: "When activating Step of the Wind, increase your Speed by 20 feet until the turn ends. During movement, deal elemental damage to chosen creatures approached within five feet, once per creature per turn.",
                                    trigger: "Step of the Wind",
                                    additionalSpeed: 20,
                                    damage: "martialArtsDieRoll",
                                    range: 5,
                                    damageTypes: [
                                        "Acid",
                                        "Cold",
                                        "Fire",
                                        "Lightning",
                                        "Thunder"
                                    ],
                                    maximumHitsPerTargetPerTurn: 1
                                },
                                {
                                    effectName: "Empowered Strikes",
                                    description: "Once during each of your turns, add one Martial Arts die of damage to a successful Unarmed Strike.",
                                    additionalDamage: "martialArtsDieRoll",
                                    damageType: "Current Unarmed Strike Damage Type",
                                    frequency: "Once per turn"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Warrior of the Mystic Arts",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            spellcasting: {
                castingType: "One-Third",
                spellSource: "Sorcerer",
                spellSaveDC: "8 + proficiencyBonus + WISModifier",
                spellAttackBonus: "proficiencyBonus + WISModifier",
                spellcastingFocus: [
                    "Arcane Focus"
                ],
                preparationType: "Prepared",
                changePreparedSpells: "Monk Level Up",
                maximumSpellReplacements: 1,
                recoverSpellSlots: "Long Rest",
                multiclassingContribution: "Math.floor(monkLevel / 3)"
            },
            spellSlots: {
                castingType: "oneThird",
                slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                recovery: "Long Rest",
                levels: [
                    { levelRequired: 3, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 5, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 6, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 7, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 8, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 9, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 10, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 11, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 12, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 13, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 14, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 15, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 16, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 17, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 18, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 19, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
                    { levelRequired: 20, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] }
                ]
            },
            progression: [
                { level: 3, cantrips: 2, preparedSpells: 3 },
                { level: 4, cantrips: 2, preparedSpells: 4 },
                { level: 5, cantrips: 2, preparedSpells: 4 },
                { level: 6, cantrips: 2, preparedSpells: 4 },
                { level: 7, cantrips: 2, preparedSpells: 5 },
                { level: 8, cantrips: 2, preparedSpells: 6 },
                { level: 9, cantrips: 2, preparedSpells: 6 },
                { level: 10, cantrips: 3, preparedSpells: 7 },
                { level: 11, cantrips: 3, preparedSpells: 8 },
                { level: 12, cantrips: 3, preparedSpells: 8 },
                { level: 13, cantrips: 3, preparedSpells: 9 },
                { level: 14, cantrips: 3, preparedSpells: 10 },
                { level: 15, cantrips: 3, preparedSpells: 10 },
                { level: 16, cantrips: 3, preparedSpells: 11 },
                { level: 17, cantrips: 3, preparedSpells: 11 },
                { level: 18, cantrips: 3, preparedSpells: 11 },
                { level: 19, cantrips: 3, preparedSpells: 12 },
                { level: 20, cantrips: 3, preparedSpells: 13 }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Spellcasting",
                            description: "Learn Sorcerer spells and cantrips using Wisdom. Begin with two cantrips and three prepared first-level spells. Gain additional spellcasting abilities according to your subclass progression. Replace one cantrip and one prepared spell when gaining a Monk level.",
                            startingCantrips: 2,
                            startingPreparedSpells: 3,
                            spellSource: "Sorcerer",
                            recommendedCantrips: [
                                "Blade Ward",
                                "Thunderclap"
                            ],
                            recommendedSpells: [
                                "Jump",
                                "Magic Missile",
                                "Shield"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Mystic Fighting Style",
                            description: "During your Attack action, replace one Unarmed Strike with a Sorcerer cantrip that normally requires an action to cast.",
                            replaceAttacks: 1,
                            maximumSpellLevel: 0,
                            requiredCastingTime: "Action"
                        },
                        {
                            skillName: "Mystic Focus",
                            description: "Convert magical spell resources into Focus Points or consume Focus Points to recover expended spell slots.",
                            effects: [
                                {
                                    effectName: "Convert Spell Slots",
                                    description: "Without requiring an action, consume one spell slot and restore expended Focus Points equal to the slot's level.",
                                    focusPointsRestored: "spellSlotLevel",
                                    actionRequired: false
                                },
                                {
                                    effectName: "Recover Spell Slots",
                                    description: "After completing a Short Rest or activating Uncanny Metabolism, spend available Focus Points to recover one expended spell slot.",
                                    triggers: [
                                        "Short Rest",
                                        "Uncanny Metabolism"
                                    ],
                                    maximumSlotsRecovered: 1,
                                    maximumSpellSlotLevel: 4,
                                    options: [
                                        {
                                            levelRequired: 6,
                                            spellSlotLevel: 1,
                                            focusPointCost: 2
                                        },
                                        {
                                            levelRequired: 7,
                                            spellSlotLevel: 2,
                                            focusPointCost: 3
                                        },
                                        {
                                            levelRequired: 13,
                                            spellSlotLevel: 3,
                                            focusPointCost: 5
                                        },
                                        {
                                            levelRequired: 19,
                                            spellSlotLevel: 4,
                                            focusPointCost: 6
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Focused Strike",
                            description: "After applying Stunning Strike to a creature, impose Disadvantage on its saving throws against your spells until your next turn begins, regardless of whether it succeeded on the Stunning Strike saving throw.",
                            trigger: "Stunning Strike",
                            savingThrowDisadvantage: true,
                            appliesRegardlessOfSaveResult: true,
                            duration: "Until start of next turn"
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Improved Mystic Fighting Style",
                            description: "When activating Flurry of Blows, replace two of its Unarmed Strikes with a first-level or second-level Sorcerer spell that normally requires an action. Cast it as part of the Flurry of Blows Bonus Action.",
                            trigger: "Flurry of Blows",
                            replaceAttacks: 2,
                            eligibleSpellLevels: [1, 2],
                            requiredCastingTime: "Action",
                            resultingActionType: "Bonus Action"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Warrior of the Open Hand",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            featureAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024",
                publisher: "Wizards of the Coast"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Open Hand Technique",
                            description: "When hitting a creature with an attack granted by Flurry of Blows, apply one additional martial effect.",
                            trigger: "Successful Flurry of Blows Attack",
                            choose: 1,
                            options: [
                                {
                                    optionName: "Addle",
                                    description: "Prevent the target from making Opportunity Attacks until its next turn begins.",
                                    preventsOpportunityAttacks: true,
                                    duration: "Until start of target's next turn",
                                    savingThrowRequired: false
                                },
                                {
                                    optionName: "Push",
                                    description: "Force the target to make a Strength saving throw. On failure, push it up to 15 feet away.",
                                    savingThrow: "STR",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    pushDistance: 15
                                },
                                {
                                    optionName: "Topple",
                                    description: "Force the target to make a Dexterity saving throw. On failure, knock the target Prone.",
                                    savingThrow: "DEX",
                                    savingThrowDC: "8 + proficiencyBonus + WISModifier",
                                    condition: "Prone"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Wholeness of Body",
                            description: "Use a Bonus Action to restore your own Hit Points by rolling one Martial Arts die and adding your Wisdom modifier. Restore at least one Hit Point.",
                            actionType: "Bonus Action",
                            healing: "max(1, martialArtsDieRoll + WISModifier)",
                            uses: "max(1, WISModifier)",
                            recharge: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Fleet Step",
                            description: "After using a Bonus Action other than Step of the Wind, immediately activate Step of the Wind without needing a separate Bonus Action. Its normal Focus Point costs still apply.",
                            trigger: "Different Bonus Action",
                            additionalFeature: "Step of the Wind",
                            additionalBonusActionRequired: false
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Quivering Palm",
                            description: "After hitting a creature with an Unarmed Strike, spend four Focus Points to place supernatural vibrations within it. Activate the vibrations later using an action or by replacing one attack of the Attack action. The target makes a Constitution saving throw against 10d12 Force damage, taking half damage on success.",
                            focusPointCost: 4,
                            trigger: "Successful Unarmed Strike",
                            durationDays: "monkLevel",
                            maximumAffectedCreatures: 1,
                            activationOptions: [
                                "Action",
                                "Replace One Attack"
                            ],
                            activationRestriction: "Same Plane",
                            damageDice: "10d12",
                            damageType: "Force",
                            savingThrow: "CON",
                            savingThrowDC: "8 + proficiencyBonus + WISModifier",
                            successfulSaveDamageMultiplier: 0.5,
                            canEndHarmlessly: true
                        }
                    ]
                }
            ]
        }
    ],
    descriptionStatus: "Mechanical summaries of official revised features."
} , {
    className: "Paladin",
    classOrigin: "Official",
    hitDice: 10,
    primaryAttributes: ["STR", "CHA"],
    spellAttribute: "CHA",
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast"
    },
    hitPoints: {
        firstLevel: 10,
        higherLevels: 6,
        abilityModifier: "CON"
    },
    proficiencies: {
        savingThrows: ["WIS", "CHA"],
        armor: [
            "Light",
            "Medium",
            "Heavy",
            "Shields"
        ],
        weapons: ["Simple", "Martial"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Athletics",
                "Insight",
                "Intimidation",
                "Medicine",
                "Persuasion",
                "Religion"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Chain Mail",
                    "Shield",
                    "Longsword",
                    "6 Javelins",
                    "Holy Symbol",
                    "Priest's Pack"
                ],
                goldGP: 9
            },
            {
                optionId: "B",
                goldGP: 150
            }
        ]
    },
    multiclassing: {
        requirements: {
            STR: 13,
            CHA: 13
        },
        proficienciesGained: [
            "Martial Weapons",
            "Light Armor",
            "Medium Armor",
            "Shields"
        ],
        spellSlotContribution: "Half class levels, rounded up"
    },
    spellcasting: {
        castingType: "half",
        levelRequired: 1,
        spellAttribute: "CHA",
        spellSaveDC: "8 + proficiencyBonus + charismaModifier",
        spellAttackModifier: "proficiencyBonus + charismaModifier",
        spellcastingFocus: "Holy Symbol",
        preparationType: "Prepared",
        preparedSpellChanges: 1,
        preparationReset: "Long Rest",
        ritualCasting: true
    },
    spellSlots: {
        castingType: "half",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] }
        ]
    },
    progression: [
        {
            levelRequired: 1,
            proficiencyBonus: 2,
            channelDivinity: 0,
            layOnHandsPool: 5,
            weaponMastery: 2,
            preparedSpells: 2,
            auraRadiusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 2,
            proficiencyBonus: 2,
            channelDivinity: 0,
            layOnHandsPool: 10,
            weaponMastery: 2,
            preparedSpells: 3,
            auraRadiusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 3,
            proficiencyBonus: 2,
            channelDivinity: 2,
            layOnHandsPool: 15,
            weaponMastery: 2,
            preparedSpells: 4,
            auraRadiusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 4,
            proficiencyBonus: 2,
            channelDivinity: 2,
            layOnHandsPool: 20,
            weaponMastery: 2,
            preparedSpells: 5,
            auraRadiusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 5,
            proficiencyBonus: 3,
            channelDivinity: 2,
            layOnHandsPool: 25,
            weaponMastery: 2,
            preparedSpells: 6,
            auraRadiusFeet: 0,
            attacksPerAction: 2
        },
        {
            levelRequired: 6,
            proficiencyBonus: 3,
            channelDivinity: 2,
            layOnHandsPool: 30,
            weaponMastery: 2,
            preparedSpells: 6,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 7,
            proficiencyBonus: 3,
            channelDivinity: 2,
            layOnHandsPool: 35,
            weaponMastery: 2,
            preparedSpells: 7,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 8,
            proficiencyBonus: 3,
            channelDivinity: 2,
            layOnHandsPool: 40,
            weaponMastery: 2,
            preparedSpells: 7,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 9,
            proficiencyBonus: 4,
            channelDivinity: 2,
            layOnHandsPool: 45,
            weaponMastery: 2,
            preparedSpells: 9,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 10,
            proficiencyBonus: 4,
            channelDivinity: 2,
            layOnHandsPool: 50,
            weaponMastery: 2,
            preparedSpells: 9,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 11,
            proficiencyBonus: 4,
            channelDivinity: 3,
            layOnHandsPool: 55,
            weaponMastery: 2,
            preparedSpells: 10,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 12,
            proficiencyBonus: 4,
            channelDivinity: 3,
            layOnHandsPool: 60,
            weaponMastery: 2,
            preparedSpells: 10,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 13,
            proficiencyBonus: 5,
            channelDivinity: 3,
            layOnHandsPool: 65,
            weaponMastery: 2,
            preparedSpells: 11,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 14,
            proficiencyBonus: 5,
            channelDivinity: 3,
            layOnHandsPool: 70,
            weaponMastery: 2,
            preparedSpells: 11,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 15,
            proficiencyBonus: 5,
            channelDivinity: 3,
            layOnHandsPool: 75,
            weaponMastery: 2,
            preparedSpells: 12,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 16,
            proficiencyBonus: 5,
            channelDivinity: 3,
            layOnHandsPool: 80,
            weaponMastery: 2,
            preparedSpells: 12,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 17,
            proficiencyBonus: 6,
            channelDivinity: 3,
            layOnHandsPool: 85,
            weaponMastery: 2,
            preparedSpells: 14,
            auraRadiusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 18,
            proficiencyBonus: 6,
            channelDivinity: 3,
            layOnHandsPool: 90,
            weaponMastery: 2,
            preparedSpells: 14,
            auraRadiusFeet: 30,
            attacksPerAction: 2
        },
        {
            levelRequired: 19,
            proficiencyBonus: 6,
            channelDivinity: 3,
            layOnHandsPool: 95,
            weaponMastery: 2,
            preparedSpells: 15,
            auraRadiusFeet: 30,
            attacksPerAction: 2
        },
        {
            levelRequired: 20,
            proficiencyBonus: 6,
            channelDivinity: 3,
            layOnHandsPool: 100,
            weaponMastery: 2,
            preparedSpells: 15,
            auraRadiusFeet: 30,
            attacksPerAction: 2
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Lay on Hands",
                    description: "Spend points from a healing pool equal to five times your Paladin level. A Bonus Action allows you to restore Hit Points by touch or spend 5 points to remove the Poisoned condition. A Long Rest restores the pool.",
                    actionType: "Bonus Action",
                    range: "Touch",
                    resource: "layOnHandsPool",
                    recovery: "Long Rest"
                },
                {
                    skillName: "Spellcasting",
                    description: "Prepare Paladin spells using Charisma. Start with two prepared level 1 spells and two spell slots. Always-prepared spells do not count toward your preparation limit."
                },
                {
                    skillName: "Weapon Mastery",
                    description: "Unlock the mastery properties of two proficient weapon types. Your selections can be changed after a Long Rest.",
                    weaponMasteryCount: 2
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Fighting Style",
                    description: "Select a Fighting Style feat for which you qualify. Alternatively, choose Blessed Warrior.",
                    options: [
                        {
                            skillName: "Blessed Warrior",
                            description: "Learn two Cleric cantrips that function as Charisma-based Paladin spells. One may be exchanged for another Cleric cantrip whenever you gain a Paladin level."
                        }
                    ]
                },
                {
                    skillName: "Paladin's Smite",
                    description: "Divine Smite is permanently prepared. Gain one casting that does not consume a spell slot per Long Rest.",
                    grantedSpells: ["Divine Smite"],
                    freeCastings: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Channel Divinity",
                    description: "Gain two uses of a shared divine resource, increasing to three at level 11. Recover one use after a Short Rest or all uses after a Long Rest. Saving throws use your Paladin spell save DC.",
                    resource: "channelDivinity",
                    shortRestRecovery: 1,
                    recovery: "Long Rest"
                },
                {
                    skillName: "Divine Sense",
                    description: "Spend Channel Divinity as a Bonus Action to identify and locate nearby Celestials, Fiends, and Undead, and detect consecrated or desecrated objects and locations. Ends early if Incapacitated.",
                    actionType: "Bonus Action",
                    resourceCost: 1,
                    resource: "channelDivinity",
                    rangeFeet: 60,
                    durationMinutes: 10
                },
                {
                    skillName: "Paladin Subclass",
                    description: "Select a sacred oath that grants additional features and permanently prepared oath spells.",
                    subclassFeatureLevels: [3, 7, 15, 20]
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Extra Attack",
                    description: "Make two attacks with the Attack action on your turn.",
                    attacksPerAction: 2
                },
                {
                    skillName: "Faithful Steed",
                    description: "Find Steed becomes permanently prepared, with one free casting per Long Rest.",
                    grantedSpells: ["Find Steed"],
                    freeCastings: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Aura of Protection",
                    description: "You and allies in your aura add your Charisma modifier, minimum +1, to saving throws. The aura stops functioning while you are Incapacitated. Multiple Auras of Protection do not stack.",
                    radiusFeet: 10,
                    bonusFormula: "Math.max(1, charismaModifier)"
                }
            ]
        },
        {
            levelRequired: 7,
            skills: []
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Abjure Foes",
                    description: "Spend Channel Divinity to target a number of visible creatures equal to your Charisma modifier, minimum one. Failed Wisdom saves inflict Frightened for one minute or until damaged. Affected creatures must choose between movement, an action, or a Bonus Action each turn.",
                    actionType: "Magic Action",
                    resource: "channelDivinity",
                    resourceCost: 1,
                    rangeFeet: 60,
                    savingThrow: "WIS",
                    durationMinutes: 1
                }
            ]
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Aura of Courage",
                    description: "Your Aura of Protection grants you and your allies immunity to Frightened. Existing fear effects are suppressed inside the aura.",
                    conditionImmunity: ["Frightened"]
                }
            ]
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Radiant Strikes",
                    description: "Successful melee weapon attacks and Unarmed Strikes deal an additional 1d8 Radiant damage.",
                    damageDice: "1d8",
                    damageType: "Radiant"
                },
                {
                    skillName: "Improved Channel Divinity",
                    description: "Your maximum Channel Divinity uses increases to three.",
                    channelDivinity: 3
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Restoring Touch",
                    description: "Lay on Hands can remove additional conditions by consuming 5 healing points per condition instead of restoring those Hit Points.",
                    resource: "layOnHandsPool",
                    resourceCost: 5,
                    removableConditions: [
                        "Blinded",
                        "Charmed",
                        "Deafened",
                        "Frightened",
                        "Paralyzed",
                        "Stunned"
                    ]
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Aura Expansion",
                    description: "Increase the radius of Aura of Protection and its associated aura benefits to 30 feet.",
                    radiusFeet: 30
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Select an eligible Epic Boon feat or another feat."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: []
        }
    ],
    subClasses: [
        {
            subClassName: "Oath of Devotion",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Protection from Evil and Good",
                        "Shield of Faith"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Aid", "Zone of Truth"]
                },
                {
                    levelRequired: 9,
                    spells: ["Beacon of Hope", "Dispel Magic"]
                },
                {
                    levelRequired: 13,
                    spells: [
                        "Freedom of Movement",
                        "Guardian of Faith"
                    ]
                },
                {
                    levelRequired: 17,
                    spells: ["Commune", "Flame Strike"]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of Devotion Spells",
                            description: "Automatically prepare the spells in the oathSpells array as their required levels are reached."
                        },
                        {
                            skillName: "Sacred Weapon",
                            description: "Spend Channel Divinity during an Attack action. A held melee weapon gains a Charisma-based attack bonus of at least +1 and may deal Radiant damage instead of its usual type. It illuminates a 20-foot radius, with dim light extending another 20 feet. Losing possession ends the effect.",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            durationMinutes: 10
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Aura of Devotion",
                            description: "Allies and the Paladin are protected against Charmed while within Aura of Protection; an existing charm is temporarily suppressed.",
                            conditionImmunity: ["Charmed"]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Smite of Protection",
                            description: "Casting Divine Smite grants Half Cover to the Paladin and allies inside the aura until the Paladin's next turn begins.",
                            armorClassBonus: 2,
                            dexteritySaveBonus: 2
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Holy Nimbus",
                            description: "Activate a sunlit aura as a Bonus Action. Enemies beginning their turns inside suffer Radiant damage equal to Charisma modifier plus proficiency bonus. Gain saving throw Advantage against effects imposed by Fiends and Undead.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of Glory",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: ["Guiding Bolt", "Heroism"]
                },
                {
                    levelRequired: 5,
                    spells: ["Enhance Ability", "Magic Weapon"]
                },
                {
                    levelRequired: 9,
                    spells: ["Haste", "Protection from Energy"]
                },
                {
                    levelRequired: 13,
                    spells: ["Compulsion", "Freedom of Movement"]
                },
                {
                    levelRequired: 17,
                    spells: [
                        "Legend Lore",
                        "Yolande's Regal Presence"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of Glory Spells",
                            description: "Automatically prepare the spells in the oathSpells array as their required levels are reached."
                        },
                        {
                            skillName: "Inspiring Smite",
                            description: "After Divine Smite, spend Channel Divinity to divide a pool of Temporary Hit Points equal to 2d8 plus Paladin level among chosen creatures within 30 feet, including yourself.",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            rangeFeet: 30,
                            temporaryHitPointsFormula: "2d8 + paladinLevel"
                        },
                        {
                            skillName: "Peerless Athlete",
                            description: "Spend Channel Divinity to gain Athletics and Acrobatics Advantage and extend high and long jumps by 10 feet. Normal movement costs still apply.",
                            actionType: "Bonus Action",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            durationMinutes: 60,
                            jumpDistanceBonusFeet: 10
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Aura of Alacrity",
                            description: "Permanently increase your Speed by 10 feet. Allies entering the aura for the first time during a turn or starting their turn within it receive the same increase through their next turn.",
                            speedBonusFeet: 10
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Glorious Defense",
                            description: "React when you or a visible creature within 10 feet is hit. Add your Charisma modifier, minimum +1, to that creature's AC against the attack. If it misses, make a weapon attack against the attacker if in range.",
                            actionType: "Reaction",
                            rangeFeet: 10,
                            usesFormula: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Living Legend",
                            description: "Gain Advantage on Charisma checks, convert one missed weapon attack per turn into a hit on your turn, and use your Reaction to reroll a failed saving throw, accepting the replacement result.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of the Ancients",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Ensnaring Strike",
                        "Speak with Animals"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Misty Step", "Moonbeam"]
                },
                {
                    levelRequired: 9,
                    spells: ["Plant Growth", "Protection from Energy"]
                },
                {
                    levelRequired: 13,
                    spells: ["Ice Storm", "Stoneskin"]
                },
                {
                    levelRequired: 17,
                    spells: ["Commune with Nature", "Tree Stride"]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of the Ancients Spells",
                            description: "Automatically prepare the spells in the oathSpells array as their required levels are reached."
                        },
                        {
                            skillName: "Nature's Wrath",
                            description: "Spend Channel Divinity to bind chosen visible creatures within 15 feet. Failed Strength saves inflict Restrained for up to one minute. Targets repeat the save at each turn's end.",
                            actionType: "Magic Action",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            rangeFeet: 15,
                            savingThrow: "STR",
                            durationMinutes: 1,
                            condition: "Restrained"
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Aura of Warding",
                            description: "The Paladin and allies inside Aura of Protection gain three damage resistances.",
                            damageResistances: [
                                "Necrotic",
                                "Psychic",
                                "Radiant"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Undying Sentinel",
                            description: "Once per Long Rest, replace a nonfatal reduction to 0 HP with 1 HP and additional healing equal to three times Paladin level. You also stop visibly aging and cannot be aged magically.",
                            healingFormula: "3 * paladinLevel",
                            uses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Elder Champion",
                            description: "Adopt a primal transformation. Heal 10 HP at the beginning of each turn, cast action-based spells as Bonus Actions, and impose saving throw Disadvantage on enemies within your aura against your spells and Channel Divinity.",
                            actionType: "Bonus Action",
                            durationMinutes: 1,
                            healingPerTurn: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of Vengeance",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: ["Bane", "Hunter's Mark"]
                },
                {
                    levelRequired: 5,
                    spells: ["Hold Person", "Misty Step"]
                },
                {
                    levelRequired: 9,
                    spells: ["Haste", "Protection from Energy"]
                },
                {
                    levelRequired: 13,
                    spells: ["Banishment", "Dimension Door"]
                },
                {
                    levelRequired: 17,
                    spells: ["Hold Monster", "Scrying"]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of Vengeance Spells",
                            description: "Automatically prepare the spells in the oathSpells array as their required levels are reached."
                        },
                        {
                            skillName: "Vow of Enmity",
                            description: "Spend Channel Divinity during your Attack action to designate a visible target within 30 feet. Gain Advantage against it for one minute or until designating another target. If it reaches 0 HP, transfer the vow to another nearby creature without an action.",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            rangeFeet: 30,
                            durationMinutes: 1
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Relentless Avenger",
                            description: "A successful Opportunity Attack can stop the target's movement for the current turn. You may then move half your Speed without provoking Opportunity Attacks."
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Soul of Vengeance",
                            description: "React with a melee attack after your vowed target makes an attack roll, provided that target is within your attack's range.",
                            actionType: "Reaction"
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Avenging Angel",
                            description: "Gain hovering flight and a frightening aura. Enemies beginning turns in the aura make Wisdom saves or become Frightened for one minute, ending upon damage. Attacks against those frightened targets have Advantage.",
                            actionType: "Bonus Action",
                            flySpeedFeet: 60,
                            hover: true,
                            savingThrow: "WIS",
                            durationMinutes: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of the Noble Genies",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025,
                ruleset: "2024"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Chromatic Orb",
                        "Elementalism",
                        "Thunderous Smite"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Mirror Image", "Phantasmal Force"]
                },
                {
                    levelRequired: 9,
                    spells: ["Fly", "Gaseous Form"]
                },
                {
                    levelRequired: 13,
                    spells: [
                        "Conjure Minor Elementals",
                        "Summon Elemental"
                    ]
                },
                {
                    levelRequired: 17,
                    spells: ["Banishing Smite", "Contact Other Plane"]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Genie Spells",
                            description: "Automatically prepare the elemental spells and cantrip specified in the oathSpells array."
                        },
                        {
                            skillName: "Elemental Smite",
                            description: "Spend Channel Divinity immediately after Divine Smite to select an elemental effect.",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            options: [
                                {
                                    skillName: "Dao's Crush",
                                    description: "Grapple and restrain the smite target. Escaping requires overcoming your spell save DC."
                                },
                                {
                                    skillName: "Djinni's Escape",
                                    description: "Teleport up to 30 feet to a visible vacant space. Through your next turn, gain resistance to physical weapon damage types and immunity to Grappled, Prone, and Restrained."
                                },
                                {
                                    skillName: "Efreeti's Fury",
                                    description: "Inflict 2d4 additional Fire damage on the target and 2d4 Fire damage on another visible creature within 30 feet of you."
                                },
                                {
                                    skillName: "Marid's Surge",
                                    description: "Your smite target and chosen creatures within 10 feet make Strength saves. Failure pushes them 15 feet away and knocks them Prone."
                                }
                            ]
                        },
                        {
                            skillName: "Genie's Splendor",
                            description: "While unarmored, calculate AC using Dexterity and Charisma, retaining the ability to use a Shield. Gain one additional skill proficiency.",
                            armorClassFormula: "10 + dexterityModifier + charismaModifier",
                            shieldAllowed: true,
                            proficiencies: {
                                skills: {
                                    choose: 1,
                                    options: [
                                        "Acrobatics",
                                        "Intimidation",
                                        "Performance",
                                        "Persuasion"
                                    ]
                                }
                            }
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Aura of Elemental Shielding",
                            description: "Select one elemental resistance for yourself and allies within your protective aura. Change the selection at the beginning of your turns without consuming an action.",
                            damageResistanceOptions: [
                                "Acid",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Thunder"
                            ],
                            choose: 1
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Elemental Rebuke",
                            description: "React to an attack hitting you by halving its damage, rounded down. The attacker makes a Dexterity save against 2d10 plus Charisma modifier elemental damage, taking half on success.",
                            actionType: "Reaction",
                            damageDice: "2d10",
                            damageModifier: "CHA",
                            damageTypeOptions: [
                                "Acid",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Thunder"
                            ],
                            savingThrow: "DEX",
                            usesFormula: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Noble Scion",
                            description: "Gain hovering flight and the ability to react to a failed D20 Test by yourself or an ally inside your aura, changing the failure into a success.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            flySpeedFeet: 60,
                            hover: true,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of the Holy",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "D&D: World of Warcraft",
                publicationYear: 2026,
                ruleset: "2024",
                sourceType: "Crossover"
            },
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: ["Cure Wounds", "Healing Word"]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Lesser Restoration",
                        "Prayer of Healing"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: ["Dispel Magic", "Mass Healing Word"]
                },
                {
                    levelRequired: 13,
                    spells: ["Aura of Life", "Death Ward"]
                },
                {
                    levelRequired: 17,
                    spells: [
                        "Greater Restoration",
                        "Mass Cure Wounds"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of the Holy Spells",
                            description: "Gain the permanently prepared healing and protective spells listed in oathSpells."
                        },
                        {
                            skillName: "Beacon of Light",
                            description: "Spend Channel Divinity to mark an ally. Whenever your spells or Lay on Hands heal another creature, the marked ally receives half that healing.",
                            actionType: "Magic Action",
                            rangeFeet: 60,
                            resource: "channelDivinity",
                            resourceCost: 1,
                            durationMinutes: 1
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Lightbringer's Aura",
                            description: "Your spells and Lay on Hands restore an additional 1d6 HP to Bloodied creatures inside Aura of Protection.",
                            bonusHealingDice: "1d6"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Infusion of Light",
                            description: "Casting a Radiant-damage spell replenishes Lay on Hands by the Radiant damage rolled, without exceeding the pool's normal maximum.",
                            resourceRestored: "layOnHandsPool"
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Holy Deliverance",
                            description: "Fill the aura with sunlight. Bloodied allies beginning their turns inside regain HP equal to your Charisma modifier plus proficiency bonus.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            healingFormula: "charismaModifier + proficiencyBonus",
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Oath of the Ebon Blade",
            classOrigin: "Official",
            levelRequired: 1,
            spellAttribute: "CHA",
            source: {
                book: "D&D: World of Warcraft",
                publicationYear: 2026,
                ruleset: "2024",
                sourceType: "Crossover"
            },
            featureReplacements: [
                {
                    levelRequired: 1,
                    originalFeature: "Lay on Hands",
                    replacementFeature: "Death Coil"
                },
                {
                    levelRequired: 2,
                    originalFeature: "Paladin's Smite",
                    replacementFeature: "Runic Smite"
                },
                {
                    levelRequired: 11,
                    originalFeature: "Radiant Strikes",
                    replacementFeature: "Runic Strikes"
                },
                {
                    levelRequired: 14,
                    originalFeature: "Restoring Touch",
                    replacementFeature: "Improved Death Coil"
                }
            ],
            oathSpells: [
                {
                    levelRequired: 3,
                    spells: ["Death Grip"],
                    bloodSpells: ["Vampiric Blood"],
                    frostSpells: ["Chains of Ice"],
                    unholySpells: ["Scourge Strike"]
                },
                {
                    levelRequired: 5,
                    spells: ["Death and Decay"],
                    bloodSpells: ["Spiritual Weapon"],
                    frostSpells: ["Frostscythe"],
                    unholySpells: ["Ray of Enfeeblement"]
                },
                {
                    levelRequired: 9,
                    spells: ["Summon Undead"],
                    bloodSpells: ["Leeching Strike"],
                    frostSpells: ["Remorseless Winter"],
                    unholySpells: ["Bestow Curse"]
                },
                {
                    levelRequired: 13,
                    spells: ["Freedom of Movement"],
                    bloodSpells: ["Evard's Black Tentacles"],
                    frostSpells: ["Ice Storm"],
                    unholySpells: ["Blight"]
                },
                {
                    levelRequired: 17,
                    spells: ["Circle of Power"],
                    bloodSpells: ["Bonestorm"],
                    frostSpells: ["Cone of Cold"],
                    unholySpells: ["Contagion"]
                }
            ],
            features: [
                {
                    levelRequired: 1,
                    skills: [
                        {
                            skillName: "Death Coil",
                            replaces: "Lay on Hands",
                            description: "Become Undead and gain a pool of d8s equal to 1 plus your Charisma modifier, minimum one. Spend dice against a visible target within 60 feet. A Constitution save halves Necrotic damage; an Undead target may instead receive healing equal to the roll.",
                            creatureType: "Undead",
                            actionType: "Bonus Action",
                            rangeFeet: 60,
                            resource: "deathCoilDice",
                            resourceDice: "d8",
                            resourcePoolFormula: "Math.max(1, 1 + charismaModifier)",
                            maximumDicePerUse: "Math.max(1, charismaModifier)",
                            savingThrow: "CON",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 2,
                    skills: [
                        {
                            skillName: "Runic Smite",
                            replaces: "Paladin's Smite",
                            description: "Always prepare Rune Strike rather than Divine Smite, gaining one casting without a spell slot per Long Rest.",
                            grantedSpells: ["Rune Strike"],
                            freeCastings: 1,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Oath of the Ebon Blade Spells",
                            description: "Prepare the shared oath spells and additional spells corresponding to your currently inscribed rune."
                        },
                        {
                            skillName: "Runeforging",
                            description: "Inscribe or transfer a rune on a held melee weapon after a Long Rest. Your rune specialization can be exchanged when gaining a level.",
                            options: [
                                {
                                    skillName: "Blood",
                                    description: "Gain Temporary HP equal to Paladin level plus Charisma modifier upon inscription, finishing a Long Rest, or defeating an enemy while wielding the weapon."
                                },
                                {
                                    skillName: "Frost",
                                    description: "Your weapon attacks, Paladin spells, and class features bypass Cold resistance while wielding the weapon. A successful extra attack from the Light property deals an extra 1d4 Cold damage."
                                },
                                {
                                    skillName: "Unholy",
                                    description: "Your attacks, Paladin spells, and features bypass Necrotic resistance while wielding the weapon. A Heavy inscribed weapon adds your Charisma modifier, minimum 1, as Necrotic damage to its first target hit each turn."
                                }
                            ]
                        },
                        {
                            skillName: "Runic Power",
                            description: "Spend Channel Divinity after casting Rune Strike for the effect associated with your rune.",
                            resource: "channelDivinity",
                            resourceCost: 1,
                            options: [
                                {
                                    skillName: "Blood",
                                    description: "Heal yourself for the Necrotic damage inflicted by Rune Strike."
                                },
                                {
                                    skillName: "Frost",
                                    description: "The struck target and enemies within 10 feet of it receive 2d6 Cold damage."
                                },
                                {
                                    skillName: "Unholy",
                                    description: "Curse the target through your next turn. Its next saving throw suffers a 1d6 penalty, consuming the curse."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 5,
                    skills: [
                        {
                            skillName: "Faithful Steed",
                            modifies: "Faithful Steed",
                            description: "Find Steed can summon an Undead mount with a Necrotic slam. Once per Long Rest, its Ghostly Stride permits movement through creatures and objects as Difficult Terrain for a turn; ending inside an object inflicts 1d10 Force damage on rider and mount.",
                            steedCreatureType: "Undead"
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Aura of Deathly Endurance",
                            description: "Your Aura of Protection provides additional damage resistances for yourself and allies.",
                            damageResistances: [
                                "Cold",
                                "Necrotic",
                                "Psychic"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Runic Strikes",
                            replaces: "Radiant Strikes",
                            description: "Add 1d8 Necrotic damage to successful melee weapon attacks and Unarmed Strikes.",
                            damageDice: "1d8",
                            damageType: "Necrotic"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Improved Death Coil",
                            replaces: "Restoring Touch",
                            description: "Damaging Death Coil adds your Charisma modifier, minimum 1, regardless of the saving throw result. Healing an Undead target adds your Paladin level to its healing.",
                            additionalDamageFormula: "Math.max(1, charismaModifier)",
                            additionalHealingFormula: "paladinLevel"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Runic Mastery",
                            description: "Activate a powerful rune-specific ability once per Long Rest.",
                            uses: 1,
                            recovery: "Long Rest",
                            options: [
                                {
                                    skillName: "Blood",
                                    description: "React to an attack hitting another visible creature within 10 feet. Reduce its damage by your Paladin level and lose that many HP yourself."
                                },
                                {
                                    skillName: "Frost",
                                    description: "Replace an attack with a 30-foot cone of Cold magic. Creatures make Dexterity saves against 8d6 Cold damage, receiving half on success."
                                },
                                {
                                    skillName: "Unholy",
                                    description: "Cast Summon Undead without Concentration for one minute. Its spirit receives Temporary HP equal to your level plus Charisma modifier and deals additional Necrotic damage equal to half your level, rounded up, on its first hit each turn."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 20,
                    skills: [
                        {
                            skillName: "Aspect of the Horsemen",
                            description: "For ten minutes, choose any rune specialization's Runic Power or Runic Mastery effect regardless of your inscription. Expending a level 4 spell slot restores Runic Mastery during the transformation.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 5,
                            runicMasteryRecoverySpellSlot: 4
                        }
                    ]
                }
            ]
        }
    ]
} , {
    className: "Ranger",
    classOrigin: "Official",
    hitDice: 10,
    primaryAttributes: ["DEX", "WIS"],
    spellAttribute: "WIS",
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast"
    },
    hitPoints: {
        firstLevel: 10,
        higherLevels: 6,
        abilityModifier: "CON"
    },
    proficiencies: {
        savingThrows: ["STR", "DEX"],
        armor: [
            "Light",
            "Medium",
            "Shields"
        ],
        weapons: ["Simple", "Martial"],
        tools: [],
        skills: {
            choose: 3,
            options: [
                "Animal Handling",
                "Athletics",
                "Insight",
                "Investigation",
                "Nature",
                "Perception",
                "Stealth",
                "Survival"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Studded Leather Armor",
                    "Scimitar",
                    "Shortsword",
                    "Longbow",
                    "20 Arrows",
                    "Quiver",
                    "Druidic Focus (Sprig of Mistletoe)",
                    "Explorer's Pack"
                ],
                goldGP: 7
            },
            {
                optionId: "B",
                goldGP: 150
            }
        ]
    },
    multiclassing: {
        requirements: {
            DEX: 13,
            WIS: 13
        },
        proficienciesGained: [
            "Martial Weapons",
            "Light Armor",
            "Medium Armor",
            "Shields"
        ],
        skills: {
            choose: 1,
            options: [
                "Animal Handling",
                "Athletics",
                "Insight",
                "Investigation",
                "Nature",
                "Perception",
                "Stealth",
                "Survival"
            ]
        },
        spellSlotContribution: "Half class levels, rounded up"
    },
    spellcasting: {
        castingType: "half",
        levelRequired: 1,
        spellAttribute: "WIS",
        spellSaveDC: "8 + proficiencyBonus + wisdomModifier",
        spellAttackModifier: "proficiencyBonus + wisdomModifier",
        spellcastingFocus: "Druidic Focus",
        preparationType: "Prepared",
        preparedSpellChanges: 1,
        preparationReset: "Long Rest",
        ritualCasting: true
    },
    spellSlots: {
        castingType: "half",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] }
        ]
    },
    progression: [
        {
            levelRequired: 1,
            proficiencyBonus: 2,
            favoredEnemyUses: 2,
            weaponMastery: 2,
            preparedSpells: 2,
            expertiseCount: 0,
            speedBonusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 2,
            proficiencyBonus: 2,
            favoredEnemyUses: 2,
            weaponMastery: 2,
            preparedSpells: 3,
            expertiseCount: 1,
            speedBonusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 3,
            proficiencyBonus: 2,
            favoredEnemyUses: 2,
            weaponMastery: 2,
            preparedSpells: 4,
            expertiseCount: 1,
            speedBonusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 4,
            proficiencyBonus: 2,
            favoredEnemyUses: 2,
            weaponMastery: 2,
            preparedSpells: 5,
            expertiseCount: 1,
            speedBonusFeet: 0,
            attacksPerAction: 1
        },
        {
            levelRequired: 5,
            proficiencyBonus: 3,
            favoredEnemyUses: 3,
            weaponMastery: 2,
            preparedSpells: 6,
            expertiseCount: 1,
            speedBonusFeet: 0,
            attacksPerAction: 2
        },
        {
            levelRequired: 6,
            proficiencyBonus: 3,
            favoredEnemyUses: 3,
            weaponMastery: 2,
            preparedSpells: 6,
            expertiseCount: 1,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 7,
            proficiencyBonus: 3,
            favoredEnemyUses: 3,
            weaponMastery: 2,
            preparedSpells: 7,
            expertiseCount: 1,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 8,
            proficiencyBonus: 3,
            favoredEnemyUses: 3,
            weaponMastery: 2,
            preparedSpells: 7,
            expertiseCount: 1,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 9,
            proficiencyBonus: 4,
            favoredEnemyUses: 4,
            weaponMastery: 2,
            preparedSpells: 9,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 10,
            proficiencyBonus: 4,
            favoredEnemyUses: 4,
            weaponMastery: 2,
            preparedSpells: 9,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 11,
            proficiencyBonus: 4,
            favoredEnemyUses: 4,
            weaponMastery: 2,
            preparedSpells: 10,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 12,
            proficiencyBonus: 4,
            favoredEnemyUses: 4,
            weaponMastery: 2,
            preparedSpells: 10,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 13,
            proficiencyBonus: 5,
            favoredEnemyUses: 5,
            weaponMastery: 2,
            preparedSpells: 11,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 14,
            proficiencyBonus: 5,
            favoredEnemyUses: 5,
            weaponMastery: 2,
            preparedSpells: 11,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 15,
            proficiencyBonus: 5,
            favoredEnemyUses: 5,
            weaponMastery: 2,
            preparedSpells: 12,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 16,
            proficiencyBonus: 5,
            favoredEnemyUses: 5,
            weaponMastery: 2,
            preparedSpells: 12,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 17,
            proficiencyBonus: 6,
            favoredEnemyUses: 6,
            weaponMastery: 2,
            preparedSpells: 14,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 18,
            proficiencyBonus: 6,
            favoredEnemyUses: 6,
            weaponMastery: 2,
            preparedSpells: 14,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 19,
            proficiencyBonus: 6,
            favoredEnemyUses: 6,
            weaponMastery: 2,
            preparedSpells: 15,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        },
        {
            levelRequired: 20,
            proficiencyBonus: 6,
            favoredEnemyUses: 6,
            weaponMastery: 2,
            preparedSpells: 15,
            expertiseCount: 3,
            speedBonusFeet: 10,
            attacksPerAction: 2
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Prepare Ranger spells using Wisdom. Begin with two prepared spells and two level 1 spell slots. Automatically prepared spells are excluded from the preparation limit."
                },
                {
                    skillName: "Favored Enemy",
                    description: "Hunter's Mark is permanently prepared and can be cast without spell slots a limited number of times. The number increases with Ranger level and resets after a Long Rest.",
                    grantedSpells: ["Hunter's Mark"],
                    resource: "favoredEnemyUses",
                    recovery: "Long Rest",
                    damageDice: "1d6",
                    damageType: "Force",
                    scaling: [
                        { levelRequired: 1, uses: 2 },
                        { levelRequired: 5, uses: 3 },
                        { levelRequired: 9, uses: 4 },
                        { levelRequired: 13, uses: 5 },
                        { levelRequired: 17, uses: 6 }
                    ]
                },
                {
                    skillName: "Weapon Mastery",
                    description: "Unlock mastery properties for two proficient weapon types. Change the selected weapons after a Long Rest.",
                    weaponMasteryCount: 2
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Deft Explorer",
                    description: "Gain Expertise in one proficient skill that does not already have Expertise and learn two additional languages.",
                    expertiseCount: 1,
                    additionalLanguages: 2
                },
                {
                    skillName: "Fighting Style",
                    description: "Select an eligible Fighting Style feat or the Druidic Warrior alternative.",
                    options: [
                        {
                            skillName: "Druidic Warrior",
                            description: "Learn two Druid cantrips that function as Wisdom-based Ranger spells. One may be exchanged for another Druid cantrip when gaining a Ranger level.",
                            cantripsKnown: 2,
                            spellAttribute: "WIS"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Ranger Subclass",
                    description: "Select a Ranger specialization that grants features at levels 3, 7, 11, and 15.",
                    subclassFeatureLevels: [3, 7, 11, 15]
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Extra Attack",
                    description: "The Attack action on your turn allows two attacks.",
                    attacksPerAction: 2
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Roving",
                    description: "Increase your Speed by 10 feet when not wearing Heavy Armor. Gain climbing and swimming speeds equal to your Speed.",
                    speedBonusFeet: 10,
                    climbingSpeedFormula: "speed",
                    swimmingSpeedFormula: "speed"
                }
            ]
        },
        {
            levelRequired: 7,
            skills: []
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Expertise",
                    description: "Gain Expertise in two additional proficient skills that do not already have it.",
                    expertiseCount: 2
                }
            ]
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Tireless",
                    description: "Generate Temporary Hit Points through a Magic Action. Short Rests also reduce your Exhaustion level by one.",
                    actionType: "Magic Action",
                    temporaryHitPointsFormula: "Math.max(1, 1d8 + wisdomModifier)",
                    usesFormula: "Math.max(1, wisdomModifier)",
                    recovery: "Long Rest",
                    exhaustionReduction: 1,
                    exhaustionRecovery: "Short Rest"
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: [
                {
                    skillName: "Relentless Hunter",
                    description: "Damage received cannot interrupt Concentration on Hunter's Mark. Other circumstances that end Concentration still apply.",
                    affectedSpell: "Hunter's Mark"
                }
            ]
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Nature's Veil",
                    description: "Become Invisible through the end of your next turn.",
                    actionType: "Bonus Action",
                    condition: "Invisible",
                    duration: "Until the end of your next turn",
                    usesFormula: "Math.max(1, wisdomModifier)",
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: [
                {
                    skillName: "Precise Hunter",
                    description: "Gain Advantage on attacks against the current target of Hunter's Mark.",
                    affectedSpell: "Hunter's Mark",
                    grantsAdvantage: true
                }
            ]
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Feral Senses",
                    description: "Gain Blindsight within 30 feet.",
                    senseType: "Blindsight",
                    rangeFeet: 30
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Select an eligible Epic Boon feat or another feat."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Foe Slayer",
                    description: "Increase the additional damage die of Hunter's Mark from 1d6 to 1d10.",
                    affectedSpell: "Hunter's Mark",
                    damageDice: "1d10",
                    damageType: "Force"
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Beast Master",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Primal Companion",
                            description: "Summon one magical beast using a land, sea, or sky companion profile. It acts during your turn and defaults to Dodge unless commanded. It can move and react independently, acts freely while you are Incapacitated, and disappears if you die.",
                            commandAction: "Bonus Action",
                            alternativeCommand: "Replace one attack from the Attack action with a command to use Beast's Strike",
                            revival: {
                                actionType: "Magic Action",
                                range: "Touch",
                                spellSlotCost: 1,
                                maximumTimeDeadMinutes: 60,
                                revivalTimeMinutes: 1,
                                restoresFullHitPoints: true
                            },
                            replacementRecovery: "Long Rest",
                            companionOptions: [
                                {
                                    companionName: "Beast of the Land",
                                    creatureType: "Beast",
                                    size: "Medium",
                                    alignment: "Neutral",
                                    armorClassFormula: "13 + wisdomModifier",
                                    hitPointsFormula: "5 + 5 * rangerLevel",
                                    hitDice: 8,
                                    hitDiceCountFormula: "rangerLevel",
                                    abilityScores: {
                                        STR: 14,
                                        DEX: 14,
                                        CON: 15,
                                        INT: 8,
                                        WIS: 14,
                                        CHA: 11
                                    },
                                    speeds: {
                                        walking: 40,
                                        climbing: 40
                                    },
                                    senses: {
                                        darkvisionFeet: 60,
                                        passivePerception: 12
                                    },
                                    traits: [
                                        {
                                            skillName: "Primal Bond",
                                            description: "Use the Ranger's proficiency bonus as an additional modifier to ability checks and saving throws."
                                        }
                                    ],
                                    actions: [
                                        {
                                            skillName: "Beast's Strike",
                                            attackType: "Melee",
                                            attackModifier: "spellAttackModifier",
                                            reachFeet: 5,
                                            damageFormula: "1d8 + 2 + wisdomModifier",
                                            damageTypeOptions: [
                                                "Bludgeoning",
                                                "Piercing",
                                                "Slashing"
                                            ],
                                            description: "Moving directly toward the target for at least 20 feet before a hit adds 1d6 damage and knocks a Large or smaller target Prone."
                                        }
                                    ]
                                },
                                {
                                    companionName: "Beast of the Sea",
                                    creatureType: "Beast",
                                    size: "Medium",
                                    alignment: "Neutral",
                                    armorClassFormula: "13 + wisdomModifier",
                                    hitPointsFormula: "5 + 5 * rangerLevel",
                                    hitDice: 8,
                                    hitDiceCountFormula: "rangerLevel",
                                    abilityScores: {
                                        STR: 14,
                                        DEX: 14,
                                        CON: 15,
                                        INT: 8,
                                        WIS: 14,
                                        CHA: 11
                                    },
                                    speeds: {
                                        walking: 5,
                                        swimming: 60
                                    },
                                    senses: {
                                        darkvisionFeet: 90,
                                        passivePerception: 12
                                    },
                                    traits: [
                                        {
                                            skillName: "Amphibious",
                                            description: "Can breathe both air and water."
                                        },
                                        {
                                            skillName: "Primal Bond",
                                            description: "Add the Ranger's proficiency bonus to ability checks and saving throws."
                                        }
                                    ],
                                    actions: [
                                        {
                                            skillName: "Beast's Strike",
                                            attackType: "Melee",
                                            attackModifier: "spellAttackModifier",
                                            reachFeet: 5,
                                            damageFormula: "1d6 + 2 + wisdomModifier",
                                            damageTypeOptions: [
                                                "Bludgeoning",
                                                "Piercing"
                                            ],
                                            condition: "Grappled",
                                            escapeDC: "spellSaveDC"
                                        }
                                    ]
                                },
                                {
                                    companionName: "Beast of the Sky",
                                    creatureType: "Beast",
                                    size: "Small",
                                    alignment: "Neutral",
                                    armorClassFormula: "13 + wisdomModifier",
                                    hitPointsFormula: "4 + 4 * rangerLevel",
                                    hitDice: 6,
                                    hitDiceCountFormula: "rangerLevel",
                                    abilityScores: {
                                        STR: 6,
                                        DEX: 16,
                                        CON: 13,
                                        INT: 8,
                                        WIS: 14,
                                        CHA: 11
                                    },
                                    speeds: {
                                        walking: 10,
                                        flying: 60
                                    },
                                    senses: {
                                        darkvisionFeet: 60,
                                        passivePerception: 12
                                    },
                                    traits: [
                                        {
                                            skillName: "Flyby",
                                            description: "Flying away from an enemy's reach does not provoke Opportunity Attacks."
                                        },
                                        {
                                            skillName: "Primal Bond",
                                            description: "Add the Ranger's proficiency bonus to ability checks and saving throws."
                                        }
                                    ],
                                    actions: [
                                        {
                                            skillName: "Beast's Strike",
                                            attackType: "Melee",
                                            attackModifier: "spellAttackModifier",
                                            reachFeet: 5,
                                            damageFormula: "1d4 + 3 + wisdomModifier",
                                            damageType: "Slashing"
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Exceptional Training",
                            description: "When commanded using your Bonus Action, the companion can additionally take a utility action using its own Bonus Action. Its attacks can substitute Force damage for their ordinary damage type.",
                            companionBonusActions: [
                                "Dash",
                                "Disengage",
                                "Dodge",
                                "Help"
                            ],
                            alternativeDamageType: "Force"
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Bestial Fury",
                            description: "A commanded Beast's Strike can produce two attacks. The beast's first successful attack each turn against your marked target gains the bonus Force damage of Hunter's Mark.",
                            companionAttacksPerAction: 2,
                            bonusDamageFormula: "huntersMarkDamage",
                            bonusDamageType: "Force"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Share Spells",
                            description: "A spell you cast targeting yourself may also affect your primal companion when it is within 30 feet.",
                            rangeFeet: 30
                        }
                    ]
                }
            ],
            variantFeatures: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Hunter Pets",
                            source: {
                                book: "D&D: World of Warcraft",
                                publicationYear: 2026,
                                sourceType: "Crossover"
                            },
                            description: "Select a pet family that determines the companion's profile, specialization, and available mastery. Its family can occupy one of your Weapon Mastery selections to apply that mastery to Beast's Strike."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Pet Specialization",
                            replaces: "Roving",
                            source: {
                                book: "D&D: World of Warcraft",
                                publicationYear: 2026,
                                sourceType: "Crossover"
                            },
                            description: "While your companion is within 60 feet, receive benefits associated with its pet family specialization.",
                            options: [
                                {
                                    skillName: "Cunning",
                                    description: "Increase your Speed and all companion speeds by 10 feet. The companion may cast Freedom of Movement on itself and you if in range.",
                                    grantedSpells: ["Freedom of Movement"],
                                    freeCastings: 1,
                                    recovery: "Long Rest"
                                },
                                {
                                    skillName: "Ferocity",
                                    description: "When the Bloodied companion hits with Beast's Strike, both of you recover HP equal to your Wisdom modifier. It can also cast Haste on both of you if in range.",
                                    grantedSpells: ["Haste"],
                                    freeCastings: 1,
                                    recovery: "Long Rest"
                                },
                                {
                                    skillName: "Tenacity",
                                    description: "Increase your maximum HP by your Ranger level and increase the companion's maximum HP by the same amount. The companion can cast Stoneskin on both of you if in range.",
                                    grantedSpells: ["Stoneskin"],
                                    freeCastings: 1,
                                    recovery: "Long Rest"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Fey Wanderer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [
                { levelRequired: 3, spells: ["Charm Person"] },
                { levelRequired: 5, spells: ["Misty Step"] },
                { levelRequired: 9, spells: ["Summon Fey"] },
                { levelRequired: 13, spells: ["Dimension Door"] },
                { levelRequired: 17, spells: ["Mislead"] }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Dreadful Strikes",
                            description: "Weapon hits can inflict additional Psychic damage once per target per turn.",
                            damageType: "Psychic",
                            scaling: [
                                { levelRequired: 3, damageDice: "1d4" },
                                { levelRequired: 11, damageDice: "1d6" }
                            ]
                        },
                        {
                            skillName: "Fey Wanderer Spells",
                            description: "Automatically prepare the subclass spells listed at the appropriate Ranger levels. Also select or randomly acquire a cosmetic Feywild blessing."
                        },
                        {
                            skillName: "Otherworldly Glamour",
                            description: "Add your Wisdom modifier, minimum +1, to Charisma checks and gain one social skill proficiency.",
                            bonusFormula: "Math.max(1, wisdomModifier)",
                            proficiencies: {
                                skills: {
                                    choose: 1,
                                    options: [
                                        "Deception",
                                        "Performance",
                                        "Persuasion"
                                    ]
                                }
                            }
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Beguiling Twist",
                            description: "Gain Advantage against charm and fear. When you or a visible creature within 120 feet successfully resists or ends either condition, react to redirect a charm or fear effect to another visible creature. A failed Wisdom save applies the condition for one minute, with repeat saves at the target's turn endings.",
                            actionType: "Reaction",
                            rangeFeet: 120,
                            savingThrow: "WIS",
                            conditionOptions: [
                                "Charmed",
                                "Frightened"
                            ],
                            durationMinutes: 1
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Fey Reinforcements",
                            description: "Cast Summon Fey without material components, including one free casting per Long Rest. Removing its Concentration requirement reduces that casting's duration to one minute.",
                            grantedSpells: ["Summon Fey"],
                            freeCastings: 1,
                            recovery: "Long Rest",
                            alternativeDurationMinutes: 1
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Misty Wanderer",
                            description: "Gain free castings of Misty Step based on Wisdom. Whenever casting it, you may transport a visible willing creature within 5 feet to an empty space within 5 feet of your destination.",
                            grantedSpells: ["Misty Step"],
                            usesFormula: "Math.max(1, wisdomModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Gloom Stalker",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [
                { levelRequired: 3, spells: ["Disguise Self"] },
                { levelRequired: 5, spells: ["Rope Trick"] },
                { levelRequired: 9, spells: ["Fear"] },
                { levelRequired: 13, spells: ["Greater Invisibility"] },
                { levelRequired: 17, spells: ["Seeming"] }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Gloom Stalker Spells",
                            description: "Automatically prepare the spells in the subclassSpells array."
                        },
                        {
                            skillName: "Dread Ambusher",
                            description: "Gain 10 feet of additional movement on the first turn of combat, add Wisdom to Initiative, and gain a limited Psychic damage ability.",
                            firstTurnSpeedBonusFeet: 10,
                            initiativeBonusFormula: "wisdomModifier",
                            abilities: [
                                {
                                    skillName: "Dreadful Strike",
                                    description: "Add Psychic damage to a successful weapon attack once per turn.",
                                    damageType: "Psychic",
                                    usesFormula: "Math.max(1, wisdomModifier)",
                                    recovery: "Long Rest",
                                    scaling: [
                                        {
                                            levelRequired: 3,
                                            damageDice: "2d6"
                                        },
                                        {
                                            levelRequired: 11,
                                            damageDice: "2d8"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Umbral Sight",
                            description: "Gain 60-foot Darkvision, or extend existing Darkvision by 60 feet. While completely within Darkness, become Invisible to creatures relying on Darkvision to perceive you.",
                            darkvisionFeet: 60,
                            existingDarkvisionBonusFeet: 60
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Iron Mind",
                            description: "Gain Wisdom saving throw proficiency. If already proficient, select Intelligence or Charisma saving throw proficiency instead.",
                            savingThrowProficiency: "WIS",
                            alternativeProficiencies: [
                                "INT",
                                "CHA"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Stalker's Flurry",
                            description: "Increase Dreadful Strike to 2d8 Psychic damage and select an additional effect whenever using it.",
                            damageDice: "2d8",
                            options: [
                                {
                                    skillName: "Sudden Strike",
                                    description: "Make another attack with the same weapon against a different nearby creature within 5 feet of the original target and within weapon range."
                                },
                                {
                                    skillName: "Mass Fear",
                                    description: "The target and creatures within 10 feet of it make Wisdom saves. Failure causes Frightened until your next turn begins.",
                                    savingThrow: "WIS",
                                    radiusFeet: 10,
                                    condition: "Frightened"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Shadowy Dodge",
                            description: "React to an incoming attack by imposing Disadvantage. After the attack resolves, teleport to a visible unoccupied location within 30 feet regardless of the attack's outcome.",
                            actionType: "Reaction",
                            teleportDistanceFeet: 30
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Hunter",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Hunter's Lore",
                            description: "Hunter's Mark reveals the marked creature's immunities, resistances, and vulnerabilities.",
                            affectedSpell: "Hunter's Mark"
                        },
                        {
                            skillName: "Hunter's Prey",
                            description: "Select one offensive ability. Exchange it after a Short or Long Rest.",
                            choose: 1,
                            options: [
                                {
                                    skillName: "Colossus Slayer",
                                    description: "Once per turn, a successful weapon attack against an injured target deals an additional 1d8 weapon damage.",
                                    damageDice: "1d8",
                                    usesPerTurn: 1
                                },
                                {
                                    skillName: "Horde Breaker",
                                    description: "Once during your turn, make an additional attack with the same weapon against another creature within 5 feet of the original target, within weapon range, and not previously attacked that turn.",
                                    additionalAttacks: 1,
                                    targetDistanceFeet: 5
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Defensive Tactics",
                            description: "Select one defensive option, exchangeable after either type of rest.",
                            choose: 1,
                            options: [
                                {
                                    skillName: "Escape the Horde",
                                    description: "Enemies have Disadvantage on Opportunity Attacks against you."
                                },
                                {
                                    skillName: "Multiattack Defense",
                                    description: "After a creature hits you, its subsequent attack rolls against you during the current turn have Disadvantage."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Superior Hunter's Prey",
                            description: "Once per turn when damaging your marked enemy, apply Hunter's Mark bonus damage to a different visible creature within 30 feet of that enemy.",
                            rangeFeet: 30,
                            damageFormula: "huntersMarkDamage",
                            usesPerTurn: 1
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Superior Hunter's Defense",
                            description: "React to incoming damage by gaining resistance to that damage and further damage of its type for the remainder of the current turn.",
                            actionType: "Reaction",
                            duration: "Until the end of the current turn"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Winter Walker",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025,
                ruleset: "2024"
            },
            subclassSpells: [
                { levelRequired: 3, spells: ["Ice Knife"] },
                { levelRequired: 5, spells: ["Hold Person"] },
                { levelRequired: 9, spells: ["Remove Curse"] },
                { levelRequired: 13, spells: ["Ice Storm"] },
                { levelRequired: 17, spells: ["Cone of Cold"] }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Winter Walker Spells",
                            description: "Automatically prepare the spells in the subclassSpells array."
                        },
                        {
                            skillName: "Frigid Explorer",
                            description: "Gain Cold resistance, bypass enemy Cold resistance with your Ranger abilities, spells, and weapon attacks, and add freezing damage to weapon hits.",
                            damageResistances: ["Cold"],
                            ignoredDamageResistances: ["Cold"],
                            abilities: [
                                {
                                    skillName: "Polar Strikes",
                                    description: "Apply additional Cold damage once per target per turn.",
                                    damageType: "Cold",
                                    scaling: [
                                        {
                                            levelRequired: 3,
                                            damageDice: "1d4"
                                        },
                                        {
                                            levelRequired: 11,
                                            damageDice: "1d6"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            skillName: "Hunter's Rime",
                            description: "Casting Hunter's Mark grants Temporary HP and prevents the marked creature from using Disengage.",
                            temporaryHitPointsFormula: "1d10 + rangerLevel",
                            restrictedActions: ["Disengage"]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Fortifying Soul",
                            description: "Heal visible chosen creatures and protect them against fear with saving throw Advantage for one hour.",
                            actionType: "Magic Action",
                            targetCountFormula: "Math.max(1, wisdomModifier)",
                            healingFormula: "1d10 + rangerLevel",
                            durationMinutes: 60,
                            uses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Chilling Retribution",
                            description: "React to an attack hitting you. The attacker makes a Wisdom save or becomes Stunned with zero Speed through your next turn.",
                            actionType: "Reaction",
                            savingThrow: "WIS",
                            condition: "Stunned",
                            speedReduction: "0",
                            usesFormula: "Math.max(1, wisdomModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Frozen Haunt",
                            description: "When casting Hunter's Mark, transform for the duration of the spell. Become immune to Cold and several conditions, deal freezing aura damage on transformation and at turn beginnings, and move through creatures or objects as Difficult Terrain. Ending a turn within either inflicts 1d10 Force damage. Ending the form inside one moves you to the nearest empty space.",
                            damageImmunities: ["Cold"],
                            conditionImmunities: [
                                "Grappled",
                                "Prone",
                                "Restrained"
                            ],
                            auraRadiusFeet: 15,
                            auraDamageDice: "2d4",
                            auraDamageType: "Cold",
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoverySpellSlot: 4,
                            allowsHigherLevelSlot: true
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Hollow Warden",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "WIS",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026,
                ruleset: "2024"
            },
            subclassSpells: [
                { levelRequired: 3, spells: ["Wrathful Smite"] },
                { levelRequired: 5, spells: ["Alter Self"] },
                { levelRequired: 9, spells: ["Phantom Steed"] },
                { levelRequired: 13, spells: ["Dominate Beast"] },
                { levelRequired: 17, spells: ["Steel Wind Strike"] }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Hollow Warden Spells",
                            description: "Automatically prepare the spells in the subclassSpells array."
                        },
                        {
                            skillName: "Wrath of the Wild",
                            description: "Spend one Favored Enemy use to assume a monstrous form for one minute. The transformation ends upon Incapacitation, death, or voluntary dismissal.",
                            actionType: "Bonus Action",
                            resource: "favoredEnemyUses",
                            resourceCost: 1,
                            durationMinutes: 1,
                            abilities: [
                                {
                                    skillName: "Ancient Armor",
                                    description: "Gain additional AC while transformed.",
                                    scaling: [
                                        {
                                            levelRequired: 3,
                                            armorClassBonus: 1
                                        },
                                        {
                                            levelRequired: 11,
                                            armorClassBonus: 2
                                        }
                                    ]
                                },
                                {
                                    skillName: "Prowling Retribution",
                                    description: "Make an Opportunity Attack against a visible creature within 5 feet immediately after it damages you or an ally.",
                                    rangeFeet: 5
                                },
                                {
                                    skillName: "Unnerving Aura",
                                    description: "Chosen nearby creatures make Wisdom saving throws when you transform and when your subsequent turns begin. Failure inflicts Frightened until your next turn begins.",
                                    radiusFeet: 10,
                                    savingThrow: "WIS",
                                    condition: "Frightened"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Hungering Might",
                            description: "Add Wisdom, minimum +1, to Constitution saves. While transformed and Bloodied, a successful attack may restore HP once per turn.",
                            constitutionSaveBonusFormula: "Math.max(1, wisdomModifier)",
                            healingFormula: "1d10 + wisdomModifier",
                            usesPerTurn: 1
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Rot and Violence",
                            description: "Your Wrath of the Wild transformation gains two further abilities.",
                            abilities: [
                                {
                                    skillName: "Menacing Aura",
                                    description: "Creatures failing the Unnerving Aura save also lose Reactions and the ability to receive healing until your next turn begins."
                                },
                                {
                                    skillName: "Strangling Roots",
                                    description: "Successful weapon attacks may apply Sap or Slow in addition to a different mastery already being activated.",
                                    additionalMasteryOptions: [
                                        "Sap",
                                        "Slow"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Ancient Might",
                            description: "Gain additional offensive and survival benefits from the ancient forces of the wild.",
                            abilities: [
                                {
                                    skillName: "Ominous Strikes",
                                    description: "Hits against Frightened creatures inflict additional damage equal to your Wisdom modifier.",
                                    bonusDamageFormula: "wisdomModifier"
                                },
                                {
                                    skillName: "Persistent Wrath",
                                    description: "If transformed and reduced to zero HP without being killed outright, set your HP to twice your Ranger level instead.",
                                    hitPointsFormula: "2 * rangerLevel",
                                    uses: 1,
                                    recovery: "Long Rest",
                                    alternativeRecoverySpellSlot: 4,
                                    allowsHigherLevelSlot: true
                                },
                                {
                                    skillName: "Timeless",
                                    description: "Become immune to Exhaustion.",
                                    conditionImmunities: ["Exhaustion"]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Demon Hunter",
            classOrigin: "Official",
            levelRequired: 3,
            firstModifiedClassLevel: 1,
            spellAttribute: "WIS",
            source: {
                book: "D&D: World of Warcraft",
                publicationYear: 2026,
                ruleset: "2024",
                sourceType: "Crossover"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: ["Throw Glaive"],
                    devourerSpells: ["Consume Soul"],
                    havocSpells: ["Fel Rush"],
                    vengeanceSpells: ["Infernal Strike"]
                },
                {
                    levelRequired: 5,
                    spells: ["Sigil of Flame"],
                    devourerSpells: ["Misty Step"],
                    havocSpells: ["Eye Beam"],
                    vengeanceSpells: ["Fiery Brand"]
                },
                {
                    levelRequired: 9,
                    spells: ["Metamorphosis"],
                    devourerSpells: ["Soul Reap"],
                    havocSpells: ["Blink"],
                    vengeanceSpells: ["Demon Spikes"]
                },
                {
                    levelRequired: 13,
                    spells: ["Chaos Nova"],
                    devourerSpells: ["Collapsing Star"],
                    havocSpells: ["Fire Shield"],
                    vengeanceSpells: ["Banishment"]
                },
                {
                    levelRequired: 17,
                    spells: ["Destructive Wave"],
                    devourerSpells: ["Steel Wind Strike"],
                    havocSpells: ["Conjure Volley"],
                    vengeanceSpells: ["Sigil of Chains"]
                }
            ],
            specializationOptions: [
                "Devourer",
                "Havoc",
                "Vengeance"
            ],
            featureReplacements: [
                {
                    levelRequired: 18,
                    originalFeature: "Feral Senses",
                    replacementFeature: "Improved Spectral Sight"
                }
            ],
            features: [
                {
                    levelRequired: 1,
                    skills: [
                        {
                            skillName: "Spellcasting",
                            modifies: "Spellcasting",
                            description: "Use an Arcane Focus instead of a Druidic Focus for Ranger spells.",
                            spellcastingFocus: "Arcane Focus"
                        }
                    ]
                },
                {
                    levelRequired: 2,
                    skills: [
                        {
                            skillName: "Deft Explorer",
                            modifies: "Deft Explorer",
                            description: "Retain the normal Expertise and language benefits, with Eredun and Nathrezim recommended for the crossover setting.",
                            recommendedLanguages: [
                                "Eredun",
                                "Nathrezim"
                            ]
                        },
                        {
                            skillName: "Fighting Style",
                            modifies: "Fighting Style",
                            description: "Retain ordinary Fighting Style selections and Druidic Warrior, with Void Warrior as another alternative.",
                            additionalOptions: [
                                {
                                    skillName: "Void Warrior",
                                    description: "Learn two Warlock cantrips using Wisdom as Ranger spells. One cantrip can be exchanged for another Warlock cantrip when gaining a Ranger level.",
                                    cantripsKnown: 2,
                                    spellAttribute: "WIS"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Demon Hunter Spells",
                            description: "Always prepare the shared subclass spells and the additional spells from one selected specialization."
                        },
                        {
                            skillName: "Soul Fragments",
                            description: "Create a pool of crystalline soul fragments after each Long Rest. Unspent fragments disappear at the next Long Rest and return to your person if separated by more than 30 feet. Recover one expended fragment with a Reaction when a visible enemy within 30 feet dies.",
                            resource: "soulFragments",
                            recovery: "Long Rest",
                            scaling: [
                                {
                                    levelRequired: 3,
                                    resourceFormula: "Math.max(1, wisdomModifier)"
                                },
                                {
                                    levelRequired: 13,
                                    resourceFormula: "Math.max(1, wisdomModifier + 1)"
                                },
                                {
                                    levelRequired: 17,
                                    resourceFormula: "Math.max(1, wisdomModifier + 2)"
                                }
                            ],
                            abilities: [
                                {
                                    skillName: "Double Jump",
                                    description: "Trade one soul fragment for a casting of either Feather Fall or Jump without using a spell slot.",
                                    resourceCost: 1,
                                    spellOptions: [
                                        "Feather Fall",
                                        "Jump"
                                    ]
                                },
                                {
                                    skillName: "Soul Cleave",
                                    description: "Once during your turn, replace one attack by spending a fragment to release a 10-foot burst. Creatures failing Dexterity saves suffer Psychic damage, and you recover HP equal to Wisdom modifier for each failure.",
                                    resourceCost: 1,
                                    radiusFeet: 10,
                                    savingThrow: "DEX",
                                    damageFormula: "1d12 + wisdomModifier",
                                    damageType: "Psychic"
                                }
                            ]
                        },
                        {
                            skillName: "Spectral Sight",
                            description: "Gain Blindsight within 10 feet.",
                            senseType: "Blindsight",
                            rangeFeet: 10
                        }
                    ]
                },
                {
                    levelRequired: 7,
                    skills: [
                        {
                            skillName: "Torment",
                            description: "Your marked enemy has Disadvantage when attacking other targets. Once per turn, hitting it with a weapon or Ranger spell attack can activate an additional effect.",
                            affectedSpell: "Hunter's Mark",
                            options: [
                                {
                                    skillName: "Aura of Pain",
                                    description: "Reduce the target's next saving throw by 1d4 if made before your next turn ends.",
                                    savingThrowPenalty: "1d4"
                                },
                                {
                                    skillName: "Chaos Strike",
                                    description: "Inflict 1d8 additional Fire damage.",
                                    damageDice: "1d8",
                                    damageType: "Fire"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 11,
                    skills: [
                        {
                            skillName: "Illidari Knowledge",
                            description: "Unlock additional spellcasting applications for soul fragments.",
                            abilities: [
                                {
                                    skillName: "Disrupt",
                                    description: "Spend two soul fragments to cast Counterspell when its normal trigger occurs.",
                                    resource: "soulFragments",
                                    resourceCost: 2,
                                    actionType: "Reaction",
                                    grantedSpells: ["Counterspell"]
                                },
                                {
                                    skillName: "Warglaive Mastery",
                                    description: "Spend a soul fragment to cast Throw Glaive without a spell slot.",
                                    resource: "soulFragments",
                                    resourceCost: 1,
                                    actionType: "Bonus Action",
                                    grantedSpells: ["Throw Glaive"]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 15,
                    skills: [
                        {
                            skillName: "Soul Shatter",
                            description: "Increase Soul Cleave damage to 2d12 plus Wisdom modifier. Recover one soul fragment when rolling Initiative if the pool is empty.",
                            affectedFeature: "Soul Cleave",
                            damageFormula: "2d12 + wisdomModifier",
                            initiativeResourceRecovery: 1
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Improved Spectral Sight",
                            replaces: "Feral Senses",
                            description: "Gain Truesight within 30 feet instead of the standard Ranger's Feral Senses feature.",
                            senseType: "Truesight",
                            rangeFeet: 30
                        }
                    ]
                }
            ]
        }
    ]
} , {
    className: "Rogue",
    classOrigin: "Official",
    hitDice: 8,
    primaryAttributes: ["DEX"],
    spellAttribute: null,
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast"
    },
    hitPoints: {
        firstLevel: 8,
        higherLevels: 5,
        abilityModifier: "CON"
    },
    proficiencies: {
        savingThrows: ["DEX", "INT"],
        armor: ["Light"],
        weapons: [
            "Simple",
            "Martial Weapons with Finesse",
            "Martial Weapons with Light"
        ],
        tools: ["Thieves' Tools"],
        skills: {
            choose: 4,
            options: [
                "Acrobatics",
                "Athletics",
                "Deception",
                "Insight",
                "Intimidation",
                "Investigation",
                "Perception",
                "Persuasion",
                "Sleight of Hand",
                "Stealth"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Leather Armor",
                    "2 Daggers",
                    "Shortsword",
                    "Shortbow",
                    "20 Arrows",
                    "Quiver",
                    "Thieves' Tools",
                    "Burglar's Pack"
                ],
                goldGP: 8
            },
            {
                optionId: "B",
                goldGP: 100
            }
        ]
    },
    multiclassing: {
        requirements: {
            DEX: 13
        },
        proficienciesGained: [
            "Light Armor",
            "Thieves' Tools"
        ],
        skills: {
            choose: 1,
            options: [
                "Acrobatics",
                "Athletics",
                "Deception",
                "Insight",
                "Intimidation",
                "Investigation",
                "Perception",
                "Persuasion",
                "Sleight of Hand",
                "Stealth"
            ]
        },
        spellSlotContribution: "None unless Arcane Trickster"
    },
    spellcasting: {
        castingType: "none",
        spellAttribute: null
    },
    spellSlots: {
        castingType: "none",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: null,
        levels: [
            { levelRequired: 1, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 12, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 13, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 14, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 15, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 16, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 17, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 18, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 19, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 20, slots: [0, 0, 0, 0, 0, 0, 0, 0, 0] }
        ]
    },
    progression: [
        {
            levelRequired: 1,
            proficiencyBonus: 2,
            sneakAttackDice: "1d6",
            expertiseCount: 2,
            weaponMastery: 2,
            cunningStrikeEffects: 0
        },
        {
            levelRequired: 2,
            proficiencyBonus: 2,
            sneakAttackDice: "1d6",
            expertiseCount: 2,
            weaponMastery: 2,
            cunningStrikeEffects: 0
        },
        {
            levelRequired: 3,
            proficiencyBonus: 2,
            sneakAttackDice: "2d6",
            expertiseCount: 2,
            weaponMastery: 2,
            cunningStrikeEffects: 0
        },
        {
            levelRequired: 4,
            proficiencyBonus: 2,
            sneakAttackDice: "2d6",
            expertiseCount: 2,
            weaponMastery: 2,
            cunningStrikeEffects: 0
        },
        {
            levelRequired: 5,
            proficiencyBonus: 3,
            sneakAttackDice: "3d6",
            expertiseCount: 2,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 6,
            proficiencyBonus: 3,
            sneakAttackDice: "3d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 7,
            proficiencyBonus: 3,
            sneakAttackDice: "4d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 8,
            proficiencyBonus: 3,
            sneakAttackDice: "4d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 9,
            proficiencyBonus: 4,
            sneakAttackDice: "5d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 10,
            proficiencyBonus: 4,
            sneakAttackDice: "5d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 1
        },
        {
            levelRequired: 11,
            proficiencyBonus: 4,
            sneakAttackDice: "6d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 12,
            proficiencyBonus: 4,
            sneakAttackDice: "6d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 13,
            proficiencyBonus: 5,
            sneakAttackDice: "7d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 14,
            proficiencyBonus: 5,
            sneakAttackDice: "7d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 15,
            proficiencyBonus: 5,
            sneakAttackDice: "8d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 16,
            proficiencyBonus: 5,
            sneakAttackDice: "8d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 17,
            proficiencyBonus: 6,
            sneakAttackDice: "9d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 18,
            proficiencyBonus: 6,
            sneakAttackDice: "9d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 19,
            proficiencyBonus: 6,
            sneakAttackDice: "10d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        },
        {
            levelRequired: 20,
            proficiencyBonus: 6,
            sneakAttackDice: "10d6",
            expertiseCount: 4,
            weaponMastery: 2,
            cunningStrikeEffects: 2
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Expertise",
                    description: "Select two proficient skills and double your proficiency bonus on checks using those skills.",
                    expertiseCount: 2
                },
                {
                    skillName: "Sneak Attack",
                    description: "Once per turn, add scaling damage to a successful Finesse or Ranged weapon attack with Advantage. Alternatively, qualify through a non-Incapacitated ally within 5 feet of the target, provided you lack Disadvantage.",
                    usesPerTurn: 1,
                    weaponRequirements: [
                        "Finesse",
                        "Ranged"
                    ],
                    damageType: "Weapon Damage Type",
                    scaling: [
                        { levelRequired: 1, damageDice: "1d6" },
                        { levelRequired: 3, damageDice: "2d6" },
                        { levelRequired: 5, damageDice: "3d6" },
                        { levelRequired: 7, damageDice: "4d6" },
                        { levelRequired: 9, damageDice: "5d6" },
                        { levelRequired: 11, damageDice: "6d6" },
                        { levelRequired: 13, damageDice: "7d6" },
                        { levelRequired: 15, damageDice: "8d6" },
                        { levelRequired: 17, damageDice: "9d6" },
                        { levelRequired: 19, damageDice: "10d6" }
                    ]
                },
                {
                    skillName: "Thieves' Cant",
                    description: "Learn Thieves' Cant plus one language of your choice.",
                    grantedLanguages: ["Thieves' Cant"],
                    additionalLanguages: 1
                },
                {
                    skillName: "Weapon Mastery",
                    description: "Unlock mastery properties for two proficient weapon types. Your selections can change after a Long Rest.",
                    weaponMasteryCount: 2
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Cunning Action",
                    description: "Perform one of the listed actions using your Bonus Action.",
                    actionType: "Bonus Action",
                    availableActions: [
                        "Dash",
                        "Disengage",
                        "Hide"
                    ]
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Rogue Subclass",
                    description: "Select a Rogue specialization granting additional features.",
                    subclassFeatureLevels: [3, 9, 13, 17]
                },
                {
                    skillName: "Steady Aim",
                    description: "Gain Advantage on your next attack this turn if you have not moved. Activating this ability sets your Speed to zero for the remaining turn.",
                    actionType: "Bonus Action",
                    grantsAdvantage: true,
                    requiresStationary: true
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Cunning Strike",
                    description: "Sacrifice Sneak Attack damage dice before rolling to add a special effect after resolving damage.",
                    savingThrowDC: "8 + dexterityModifier + proficiencyBonus",
                    maximumEffects: 1,
                    options: [
                        {
                            skillName: "Poison",
                            description: "A failed Constitution save inflicts Poisoned for one minute. The target can repeat the save at each turn's end.",
                            diceCost: 1,
                            requiredEquipment: ["Poisoner's Kit"],
                            savingThrow: "CON",
                            condition: "Poisoned",
                            durationMinutes: 1
                        },
                        {
                            skillName: "Trip",
                            description: "A Large or smaller target becomes Prone on a failed Dexterity save.",
                            diceCost: 1,
                            savingThrow: "DEX",
                            maximumTargetSize: "Large",
                            condition: "Prone"
                        },
                        {
                            skillName: "Withdraw",
                            description: "After attacking, move up to half your Speed without provoking Opportunity Attacks.",
                            diceCost: 1,
                            movementFormula: "speed / 2"
                        }
                    ]
                },
                {
                    skillName: "Uncanny Dodge",
                    description: "React to a hit from a visible attacker to halve its damage against you, rounding down.",
                    actionType: "Reaction",
                    damageMultiplier: 0.5
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Expertise",
                    description: "Select two additional proficient skills to receive Expertise.",
                    expertiseCount: 2
                }
            ]
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Evasion",
                    description: "Against Dexterity-save effects normally dealing half damage on success, receive zero damage on success and half on failure. Unavailable while Incapacitated.",
                    savingThrow: "DEX",
                    successfulSaveDamageMultiplier: 0,
                    failedSaveDamageMultiplier: 0.5
                },
                {
                    skillName: "Reliable Talent",
                    description: "Proficient skill and tool checks can treat natural rolls below 10 as 10.",
                    minimumD20Result: 10
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Improved Cunning Strike",
                    description: "Combine two Cunning Strike effects in a Sneak Attack by paying both dice costs.",
                    maximumEffects: 2
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Devious Strikes",
                    description: "Unlock additional effects for Cunning Strike.",
                    options: [
                        {
                            skillName: "Daze",
                            description: "A failed Constitution save restricts the target's next turn to movement, one action, or one Bonus Action.",
                            diceCost: 2,
                            savingThrow: "CON"
                        },
                        {
                            skillName: "Knock Out",
                            description: "Failure on a Constitution save causes Unconscious for one minute, ending upon damage or a successful end-of-turn repeat save.",
                            diceCost: 6,
                            savingThrow: "CON",
                            condition: "Unconscious",
                            durationMinutes: 1
                        },
                        {
                            skillName: "Obscure",
                            description: "A failed Dexterity save causes Blinded through the target's next turn.",
                            diceCost: 3,
                            savingThrow: "DEX",
                            condition: "Blinded"
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 15,
            skills: [
                {
                    skillName: "Slippery Mind",
                    description: "Gain proficiency in Wisdom and Charisma saving throws.",
                    savingThrowProficiencies: ["WIS", "CHA"]
                }
            ]
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Elusive",
                    description: "Attackers cannot benefit from Advantage against you unless you are Incapacitated."
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Select an eligible Epic Boon feat or another feat."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Stroke of Luck",
                    description: "Replace the result of a failed D20 Test with a 20.",
                    replacementD20Result: 20,
                    uses: 1,
                    recovery: ["Short Rest", "Long Rest"]
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Arcane Trickster",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            multiclassing: {
                spellSlotContribution: "One-third Rogue levels, rounded down"
            },
            spellcasting: {
                castingType: "third",
                spellAttribute: "INT",
                spellList: "Wizard",
                spellSaveDC: "8 + proficiencyBonus + intelligenceModifier",
                spellAttackModifier: "proficiencyBonus + intelligenceModifier",
                spellcastingFocus: "Arcane Focus",
                preparationType: "Prepared",
                preparedSpellChanges: 1,
                preparationReset: "Rogue Level Up",
                ritualCasting: true,
                requiredCantrips: ["Mage Hand"]
            },
            spellSlots: {
                castingType: "third",
                slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                recovery: "Long Rest",
                levels: [
                    { levelRequired: 3, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 4, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 5, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 6, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 7, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 8, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 9, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 10, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 11, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 12, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 13, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 14, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 15, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 16, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 17, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 18, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
                    { levelRequired: 19, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
                    { levelRequired: 20, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] }
                ]
            },
            progression: [
                { levelRequired: 3, cantripsKnown: 3, preparedSpells: 3 },
                { levelRequired: 4, cantripsKnown: 3, preparedSpells: 4 },
                { levelRequired: 5, cantripsKnown: 3, preparedSpells: 4 },
                { levelRequired: 6, cantripsKnown: 3, preparedSpells: 4 },
                { levelRequired: 7, cantripsKnown: 3, preparedSpells: 5 },
                { levelRequired: 8, cantripsKnown: 3, preparedSpells: 6 },
                { levelRequired: 9, cantripsKnown: 3, preparedSpells: 6 },
                { levelRequired: 10, cantripsKnown: 4, preparedSpells: 7 },
                { levelRequired: 11, cantripsKnown: 4, preparedSpells: 8 },
                { levelRequired: 12, cantripsKnown: 4, preparedSpells: 8 },
                { levelRequired: 13, cantripsKnown: 4, preparedSpells: 9 },
                { levelRequired: 14, cantripsKnown: 4, preparedSpells: 10 },
                { levelRequired: 15, cantripsKnown: 4, preparedSpells: 10 },
                { levelRequired: 16, cantripsKnown: 4, preparedSpells: 11 },
                { levelRequired: 17, cantripsKnown: 4, preparedSpells: 11 },
                { levelRequired: 18, cantripsKnown: 4, preparedSpells: 11 },
                { levelRequired: 19, cantripsKnown: 4, preparedSpells: 12 },
                { levelRequired: 20, cantripsKnown: 4, preparedSpells: 13 }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Spellcasting",
                            description: "Learn Mage Hand and two selected Wizard cantrips. Prepare three level 1 Wizard spells. Leveling permits replacement of one prepared spell and one cantrip other than Mage Hand.",
                            grantedSpells: ["Mage Hand"],
                            initialCantripsKnown: 3,
                            initialPreparedSpells: 3
                        },
                        {
                            skillName: "Mage Hand Legerdemain",
                            description: "Cast and control Mage Hand with Bonus Actions, optionally make it Invisible, and perform Sleight of Hand checks through it.",
                            actionType: "Bonus Action",
                            affectedSpell: "Mage Hand"
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Magical Ambush",
                            description: "Casting a spell while Invisible imposes Disadvantage on the affected creature's saves against that spell during the casting turn."
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Additional Cantrip",
                            description: "Learn another Wizard cantrip of your choice.",
                            cantripsKnown: 4
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Versatile Trickster",
                            description: "Using Trip with Cunning Strike can also trip a different creature within 5 feet of your Mage Hand.",
                            affectedFeature: "Trip",
                            rangeFeet: 5
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Spell Thief",
                            description: "React to a spell targeting or including you. If its caster fails an Intelligence save, negate its effect against yourself. An eligible non-cantrip spell of a castable level becomes prepared for you and unavailable to its original caster for eight hours.",
                            actionType: "Reaction",
                            savingThrow: "INT",
                            savingThrowDC: "spellSaveDC",
                            durationHours: 8,
                            uses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Assassin",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Assassinate",
                            description: "Gain Initiative Advantage. In combat's first round, gain attack Advantage against creatures that have not acted and add Rogue level to successful Sneak Attack damage.",
                            initiativeAdvantage: true,
                            bonusDamageFormula: "rogueLevel",
                            bonusDamageType: "Weapon Damage Type"
                        },
                        {
                            skillName: "Assassin's Tools",
                            description: "Receive two additional tool kits and proficiency with both.",
                            equipmentGranted: [
                                "Disguise Kit",
                                "Poisoner's Kit"
                            ],
                            toolProficiencies: [
                                "Disguise Kit",
                                "Poisoner's Kit"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Infiltration Expertise",
                            description: "Improve mimicry and remove Steady Aim's reduction of Speed.",
                            abilities: [
                                {
                                    skillName: "Masterful Mimicry",
                                    description: "Accurately reproduce a person's speech or handwriting following at least one hour of study.",
                                    studyTimeMinutes: 60
                                },
                                {
                                    skillName: "Roving Aim",
                                    description: "Steady Aim no longer sets your Speed to zero."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Envenom Weapons",
                            description: "Each failed save against your Poison Cunning Strike also inflicts 2d6 Poison damage that bypasses Poison resistance.",
                            damageDice: "2d6",
                            damageType: "Poison",
                            ignoresResistance: true
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Death Strike",
                            description: "A successful first-round Sneak Attack forces a Constitution save. Failure doubles the attack's damage.",
                            savingThrow: "CON",
                            savingThrowDC: "8 + dexterityModifier + proficiencyBonus",
                            damageMultiplier: 2
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Soulknife",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            progression: [
                { levelRequired: 3, psionicEnergyDice: 4, psionicDieSize: 6 },
                { levelRequired: 4, psionicEnergyDice: 4, psionicDieSize: 6 },
                { levelRequired: 5, psionicEnergyDice: 6, psionicDieSize: 8 },
                { levelRequired: 6, psionicEnergyDice: 6, psionicDieSize: 8 },
                { levelRequired: 7, psionicEnergyDice: 6, psionicDieSize: 8 },
                { levelRequired: 8, psionicEnergyDice: 6, psionicDieSize: 8 },
                { levelRequired: 9, psionicEnergyDice: 8, psionicDieSize: 8 },
                { levelRequired: 10, psionicEnergyDice: 8, psionicDieSize: 8 },
                { levelRequired: 11, psionicEnergyDice: 8, psionicDieSize: 10 },
                { levelRequired: 12, psionicEnergyDice: 8, psionicDieSize: 10 },
                { levelRequired: 13, psionicEnergyDice: 10, psionicDieSize: 10 },
                { levelRequired: 14, psionicEnergyDice: 10, psionicDieSize: 10 },
                { levelRequired: 15, psionicEnergyDice: 10, psionicDieSize: 10 },
                { levelRequired: 16, psionicEnergyDice: 10, psionicDieSize: 10 },
                { levelRequired: 17, psionicEnergyDice: 12, psionicDieSize: 12 },
                { levelRequired: 18, psionicEnergyDice: 12, psionicDieSize: 12 },
                { levelRequired: 19, psionicEnergyDice: 12, psionicDieSize: 12 },
                { levelRequired: 20, psionicEnergyDice: 12, psionicDieSize: 12 }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Psionic Power",
                            description: "Gain a scaling pool of subclass-specific Psionic Energy Dice.",
                            resource: "psionicEnergyDice",
                            shortRestRecovery: 1,
                            recovery: "Long Rest",
                            abilities: [
                                {
                                    skillName: "Psi-Bolstered Knack",
                                    description: "Add a psionic die to a failed proficient skill or tool check. Consume the die only if the revised check succeeds.",
                                    resourceCost: 1,
                                    consumeOnSuccess: true
                                },
                                {
                                    skillName: "Psychic Whispers",
                                    description: "Establish telepathy with visible creatures up to your proficiency bonus. A psionic die determines the duration in hours. Communication works within one mile. The first use after each Long Rest does not expend the die.",
                                    actionType: "Magic Action",
                                    resourceCost: 1,
                                    targetCountFormula: "proficiencyBonus",
                                    durationFormula: "psionicDieRoll",
                                    durationUnit: "Hours",
                                    communicationRangeMiles: 1,
                                    freeUses: 1,
                                    freeUseRecovery: "Long Rest"
                                }
                            ]
                        },
                        {
                            skillName: "Psychic Blades",
                            description: "Create a temporary psychic weapon in a free hand for attacks and Opportunity Attacks. It disappears after use. An attack on your turn permits a second blade attack using a Bonus Action if the other hand is free.",
                            weapon: {
                                weaponName: "Psychic Blade",
                                category: "Simple Melee",
                                damageDice: "1d6",
                                damageType: "Psychic",
                                properties: [
                                    "Finesse",
                                    "Thrown"
                                ],
                                normalRangeFeet: 60,
                                longRangeFeet: 120,
                                mastery: "Vex",
                                masteryCountsAgainstLimit: false
                            },
                            bonusAttack: {
                                actionType: "Bonus Action",
                                damageDice: "1d4",
                                damageType: "Psychic",
                                addsAbilityModifier: true
                            }
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Soul Blades",
                            description: "Unlock two further uses of Psionic Energy Dice.",
                            abilities: [
                                {
                                    skillName: "Homing Strikes",
                                    description: "Add a psionic die to a missed Psychic Blade attack. Spend the die only if the attack becomes successful.",
                                    resourceCost: 1,
                                    consumeOnSuccess: true
                                },
                                {
                                    skillName: "Psychic Teleportation",
                                    description: "Spend and roll a psionic die, then teleport to a visible empty space within ten times the result in feet.",
                                    actionType: "Bonus Action",
                                    resourceCost: 1,
                                    teleportDistanceFormula: "10 * psionicDieRoll"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Psychic Veil",
                            description: "Become Invisible for up to one hour. Damaging a creature or forcing a saving throw ends the effect early. Recover an expended use by spending one psionic die.",
                            actionType: "Magic Action",
                            condition: "Invisible",
                            durationMinutes: 60,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "psionicEnergyDice",
                            alternativeRecoveryCost: 1
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Rend Mind",
                            description: "A Psychic Blade Sneak Attack can impose Stunned on a failed Wisdom save for one minute, with repeat saves at turn endings.",
                            savingThrow: "WIS",
                            savingThrowDC: "8 + dexterityModifier + proficiencyBonus",
                            condition: "Stunned",
                            durationMinutes: 1,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "psionicEnergyDice",
                            alternativeRecoveryCost: 3
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Thief",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Fast Hands",
                            description: "Use a Bonus Action for eligible Sleight of Hand checks, Utilize actions, or magic item activations normally requiring a Magic action.",
                            actionType: "Bonus Action",
                            availableActions: [
                                "Pick Lock",
                                "Disarm Trap",
                                "Pick Pocket",
                                "Utilize",
                                "Activate Magic Item"
                            ]
                        },
                        {
                            skillName: "Second-Story Work",
                            description: "Gain a Climb Speed matching your Speed and optionally use Dexterity to calculate jumping distances.",
                            climbSpeedFormula: "speed",
                            alternativeJumpAttribute: "DEX"
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Supreme Sneak",
                            description: "Unlock an additional Cunning Strike option.",
                            options: [
                                {
                                    skillName: "Stealth Attack",
                                    description: "Preserve Invisibility obtained through Hide after attacking, provided the turn ends behind Three-Quarters or Total Cover.",
                                    diceCost: 1,
                                    requiredCover: [
                                        "Three-Quarters",
                                        "Total"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Use Magic Device",
                            description: "Gain improved attunement, magic item efficiency, and spell scroll access.",
                            abilities: [
                                {
                                    skillName: "Attunement",
                                    description: "Increase your maximum attuned magic items to four.",
                                    maximumAttunedItems: 4
                                },
                                {
                                    skillName: "Charges",
                                    description: "Roll 1d6 when activating a charged item property. A result of 6 prevents charge expenditure.",
                                    rollDice: "1d6",
                                    successResult: 6
                                },
                                {
                                    skillName: "Scrolls",
                                    description: "Use any spell scroll with Intelligence. Cantrips and level 1 spells require no check. Higher-level scrolls require an Intelligence-based Arcana check; failure destroys the scroll.",
                                    spellAttribute: "INT",
                                    skillCheck: "Arcana",
                                    skillCheckDC: "10 + spellLevel"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Thief's Reflexes",
                            description: "Take an additional turn during combat's first round, scheduled ten points below your normal Initiative.",
                            firstRoundTurns: 2,
                            secondTurnInitiativeFormula: "initiative - 10"
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Scion of the Three",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025,
                ruleset: "2024"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Bloodthirst",
                            description: "React when a visible enemy within 30 feet receives damage and is Bloodied afterward without dying. Teleport to a visible vacant space within 5 feet of it and make a melee attack.",
                            actionType: "Reaction",
                            triggerRangeFeet: 30,
                            destinationDistanceFeet: 5,
                            usesFormula: "Math.max(1, intelligenceModifier)",
                            recovery: "Long Rest"
                        },
                        {
                            skillName: "Dread Allegiance",
                            description: "Select one of the Dead Three to receive a damage resistance and associated Intelligence-based cantrip. Change allegiances after a Long Rest.",
                            choose: 1,
                            options: [
                                {
                                    deityName: "Bane",
                                    damageResistances: ["Psychic"],
                                    grantedSpells: ["Minor Illusion"]
                                },
                                {
                                    deityName: "Bhaal",
                                    damageResistances: ["Poison"],
                                    grantedSpells: ["Blade Ward"]
                                },
                                {
                                    deityName: "Myrkul",
                                    damageResistances: ["Necrotic"],
                                    grantedSpells: ["Chill Touch"]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Strike Fear",
                            description: "Unlock the Terrify option for Cunning Strike.",
                            options: [
                                {
                                    skillName: "Terrify",
                                    description: "A failed Wisdom save inflicts Frightened for one minute and grants you attack Advantage against the target. Repeat saves at turn endings can remove the effect.",
                                    diceCost: 1,
                                    savingThrow: "WIS",
                                    condition: "Frightened",
                                    durationMinutes: 1
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Aura of Malevolence",
                            description: "Bloodthirst teleportation damages chosen creatures within 10 feet of either its starting point or destination. Damage matches your allegiance's resistance type and bypasses that resistance.",
                            radiusFeet: 10,
                            damageFormula: "intelligenceModifier",
                            damageType: "Dread Allegiance Damage Type",
                            ignoresResistance: true
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Dread Incarnate",
                            description: "Improve Bloodthirst recovery and Sneak Attack damage consistency.",
                            abilities: [
                                {
                                    skillName: "Cutthroat",
                                    description: "Recover one Bloodthirst use after a Short Rest.",
                                    resource: "bloodthirst",
                                    shortRestRecovery: 1
                                },
                                {
                                    skillName: "Murderous Intent",
                                    description: "Treat individual Sneak Attack damage dice showing 1 or 2 as 3.",
                                    minimumSneakAttackDieResult: 3
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Phantom",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "DEX",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026,
                ruleset: "2024"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Wails from the Grave",
                            description: "After applying Sneak Attack on your turn, damage a second visible creature within 30 feet of the first using half your level-based Sneak Attack dice, rounded up.",
                            damageDiceFormula: "Math.ceil(sneakAttackDiceCount / 2) + 'd6'",
                            damageType: "Necrotic",
                            rangeFeet: 30,
                            usesFormula: "Math.max(1, dexterityModifier)",
                            recovery: "Long Rest"
                        },
                        {
                            skillName: "Whispers of the Dead",
                            description: "After either rest type, gain one temporary skill or tool proficiency you lack, replacing the previous selection.",
                            additionalProficiencies: 1,
                            selectionReset: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Tokens of the Departed",
                            description: "Acquire two supernatural soul trinkets. React to a visible creature dying within 30 feet to acquire another. New tokens replace old ones at capacity. They return to your person if separated by over 30 feet. Long Rests replenish your stock to at least two.",
                            resource: "soulTrinkets",
                            initialResourceCount: 2,
                            generationAction: "Reaction",
                            generationRangeFeet: 30,
                            longRestMinimumResourceCount: 2,
                            scaling: [
                                {
                                    levelRequired: 9,
                                    maximumSoulTrinkets: 2
                                },
                                {
                                    levelRequired: 13,
                                    maximumSoulTrinkets: 3
                                },
                                {
                                    levelRequired: 17,
                                    maximumSoulTrinkets: 4
                                }
                            ],
                            abilities: [
                                {
                                    skillName: "Death's Knell",
                                    description: "Destroy one token instead of consuming a Wails from the Grave use after dealing Sneak Attack damage on your turn.",
                                    resourceCost: 1
                                },
                                {
                                    skillName: "Life Essence",
                                    description: "Possessing at least one token grants Advantage on Constitution and Death saving throws."
                                },
                                {
                                    skillName: "Spirit Query",
                                    description: "Destroy a trinket with a Magic action to cast Augury without components using Constitution. Alternatively, ask its associated spirit one question if you know the creature.",
                                    actionType: "Magic Action",
                                    resourceCost: 1,
                                    grantedSpells: ["Augury"],
                                    spellAttribute: "CON"
                                }
                            ]
                        },
                        {
                            skillName: "Voice of Death",
                            description: "Cast Speak with Dead without components or a spell slot. An associated soul trinket may substitute for the corpse.",
                            grantedSpells: ["Speak with Dead"],
                            spellAttribute: "DEX",
                            freeCastings: 1,
                            recovery: [
                                "Short Rest",
                                "Long Rest"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Ghost Walk",
                            description: "Assume a hovering spectral form that imposes attack Disadvantage against you. Pass through objects and creatures as Difficult Terrain, receiving 1d10 Force damage if you end a turn inside one.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            flyingSpeedFeet: 10,
                            hover: true,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "soulTrinkets",
                            alternativeRecoveryCost: 1
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Death's Friend",
                            description: "Improve Wails from the Grave and soul trinket recovery.",
                            abilities: [
                                {
                                    skillName: "Death's Lament",
                                    description: "Wails from the Grave can apply its Necrotic damage to both its primary and secondary targets."
                                },
                                {
                                    skillName: "Draw of Death",
                                    description: "Gain one soul trinket when rolling Initiative if you have none.",
                                    resource: "soulTrinkets",
                                    initiativeResourceRecovery: 1
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Swashbuckler",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: null,
            source: {
                book: "D&D: World of Warcraft",
                publicationYear: 2026,
                ruleset: "2024",
                sourceType: "Crossover"
            },
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Fancy Footwork",
                            description: "A creature you target with a melee attack during your turn cannot make Opportunity Attacks against you for the remainder of that turn."
                        },
                        {
                            skillName: "Rakish Audacity",
                            description: "Add Charisma to Initiative. Qualify for Sneak Attack without Advantage when within 5 feet of the target, no other creatures are within 5 feet of you, and the attack lacks Disadvantage.",
                            initiativeBonusFormula: "charismaModifier",
                            isolatedTargetRangeFeet: 5
                        }
                    ]
                },
                {
                    levelRequired: 9,
                    skills: [
                        {
                            skillName: "Panache",
                            description: "Unlock two additional Cunning Strike options.",
                            options: [
                                {
                                    skillName: "Goad",
                                    description: "On a failed Wisdom save, the target has Disadvantage attacking anyone besides you and cannot make Opportunity Attacks against others through its next turn.",
                                    diceCost: 1,
                                    savingThrow: "WIS"
                                },
                                {
                                    skillName: "Awe",
                                    description: "Chosen creatures within 30 feet become Charmed on failed Wisdom saves until your next turn ends.",
                                    diceCost: 3,
                                    radiusFeet: 30,
                                    savingThrow: "WIS",
                                    condition: "Charmed"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 13,
                    skills: [
                        {
                            skillName: "Dashing Strikes",
                            description: "Gain additional supportive and defensive Cunning Strike effects.",
                            options: [
                                {
                                    skillName: "Invigorate",
                                    description: "A visible creature within 30 feet can add 1d6 to its attack rolls and saving throws through its next turn.",
                                    diceCost: 2,
                                    rangeFeet: 30,
                                    bonusDice: "1d6"
                                },
                                {
                                    skillName: "Parrying Stance",
                                    description: "Increase your AC by a rolled d6 until your next turn begins.",
                                    diceCost: 2,
                                    armorClassBonusFormula: "1d6"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 17,
                    skills: [
                        {
                            skillName: "Master Duelist",
                            description: "Immediately following Sneak Attack, make another attack against the same target if it is within 5 feet of you and no other creatures are within that distance.",
                            additionalAttacks: 1,
                            rangeFeet: 5
                        }
                    ]
                }
            ]
        }
    ]
} , {
    className: "Sorcerer",
    classOrigin: "Official",
    hitDice: 6,
    primaryAttributes: ["CHA"],
    spellAttribute: "CHA",
    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "2024",
        publisher: "Wizards of the Coast"
    },
    hitPoints: {
        firstLevel: 6,
        higherLevels: 4,
        abilityModifier: "CON"
    },
    proficiencies: {
        savingThrows: ["CON", "CHA"],
        armor: [],
        weapons: ["Simple"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Arcana",
                "Deception",
                "Insight",
                "Intimidation",
                "Persuasion",
                "Religion"
            ]
        }
    },
    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    "Spear",
                    "2 Daggers",
                    "Arcane Focus (Crystal)",
                    "Dungeoneer's Pack"
                ],
                goldGP: 28
            },
            {
                optionId: "B",
                goldGP: 50
            }
        ]
    },
    multiclassing: {
        requirements: {
            CHA: 13
        },
        proficienciesGained: [],
        spellSlotContribution: "Full class levels"
    },
    spellcasting: {
        castingType: "full",
        levelRequired: 1,
        spellAttribute: "CHA",
        spellSaveDC: "8 + proficiencyBonus + charismaModifier",
        spellAttackModifier: "proficiencyBonus + charismaModifier",
        spellcastingFocus: "Arcane Focus",
        preparationType: "Prepared",
        preparedSpellChanges: 1,
        preparationReset: "Sorcerer Level Up",
        cantripChanges: 1,
        cantripChangeReset: "Sorcerer Level Up",
        ritualCasting: true
    },
    spellSlots: {
        castingType: "full",
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        recovery: "Long Rest",
        levels: [
            { levelRequired: 1, slots: [2, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 2, slots: [3, 0, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 3, slots: [4, 2, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 4, slots: [4, 3, 0, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 5, slots: [4, 3, 2, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 6, slots: [4, 3, 3, 0, 0, 0, 0, 0, 0] },
            { levelRequired: 7, slots: [4, 3, 3, 1, 0, 0, 0, 0, 0] },
            { levelRequired: 8, slots: [4, 3, 3, 2, 0, 0, 0, 0, 0] },
            { levelRequired: 9, slots: [4, 3, 3, 3, 1, 0, 0, 0, 0] },
            { levelRequired: 10, slots: [4, 3, 3, 3, 2, 0, 0, 0, 0] },
            { levelRequired: 11, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 12, slots: [4, 3, 3, 3, 2, 1, 0, 0, 0] },
            { levelRequired: 13, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 14, slots: [4, 3, 3, 3, 2, 1, 1, 0, 0] },
            { levelRequired: 15, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 16, slots: [4, 3, 3, 3, 2, 1, 1, 1, 0] },
            { levelRequired: 17, slots: [4, 3, 3, 3, 2, 1, 1, 1, 1] },
            { levelRequired: 18, slots: [4, 3, 3, 3, 3, 1, 1, 1, 1] },
            { levelRequired: 19, slots: [4, 3, 3, 3, 3, 2, 1, 1, 1] },
            { levelRequired: 20, slots: [4, 3, 3, 3, 3, 2, 2, 1, 1] }
        ]
    },
    progression: [
        {
            levelRequired: 1,
            proficiencyBonus: 2,
            sorceryPoints: 0,
            cantripsKnown: 4,
            preparedSpells: 2,
            metamagicOptions: 0,
            innateSorceryUses: 2
        },
        {
            levelRequired: 2,
            proficiencyBonus: 2,
            sorceryPoints: 2,
            cantripsKnown: 4,
            preparedSpells: 4,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 3,
            proficiencyBonus: 2,
            sorceryPoints: 3,
            cantripsKnown: 4,
            preparedSpells: 6,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 4,
            proficiencyBonus: 2,
            sorceryPoints: 4,
            cantripsKnown: 5,
            preparedSpells: 7,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 5,
            proficiencyBonus: 3,
            sorceryPoints: 5,
            cantripsKnown: 5,
            preparedSpells: 9,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 6,
            proficiencyBonus: 3,
            sorceryPoints: 6,
            cantripsKnown: 5,
            preparedSpells: 10,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 7,
            proficiencyBonus: 3,
            sorceryPoints: 7,
            cantripsKnown: 5,
            preparedSpells: 11,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 8,
            proficiencyBonus: 3,
            sorceryPoints: 8,
            cantripsKnown: 5,
            preparedSpells: 12,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 9,
            proficiencyBonus: 4,
            sorceryPoints: 9,
            cantripsKnown: 5,
            preparedSpells: 14,
            metamagicOptions: 2,
            innateSorceryUses: 2
        },
        {
            levelRequired: 10,
            proficiencyBonus: 4,
            sorceryPoints: 10,
            cantripsKnown: 6,
            preparedSpells: 15,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 11,
            proficiencyBonus: 4,
            sorceryPoints: 11,
            cantripsKnown: 6,
            preparedSpells: 16,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 12,
            proficiencyBonus: 4,
            sorceryPoints: 12,
            cantripsKnown: 6,
            preparedSpells: 16,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 13,
            proficiencyBonus: 5,
            sorceryPoints: 13,
            cantripsKnown: 6,
            preparedSpells: 17,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 14,
            proficiencyBonus: 5,
            sorceryPoints: 14,
            cantripsKnown: 6,
            preparedSpells: 17,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 15,
            proficiencyBonus: 5,
            sorceryPoints: 15,
            cantripsKnown: 6,
            preparedSpells: 18,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 16,
            proficiencyBonus: 5,
            sorceryPoints: 16,
            cantripsKnown: 6,
            preparedSpells: 18,
            metamagicOptions: 4,
            innateSorceryUses: 2
        },
        {
            levelRequired: 17,
            proficiencyBonus: 6,
            sorceryPoints: 17,
            cantripsKnown: 6,
            preparedSpells: 19,
            metamagicOptions: 6,
            innateSorceryUses: 2
        },
        {
            levelRequired: 18,
            proficiencyBonus: 6,
            sorceryPoints: 18,
            cantripsKnown: 6,
            preparedSpells: 20,
            metamagicOptions: 6,
            innateSorceryUses: 2
        },
        {
            levelRequired: 19,
            proficiencyBonus: 6,
            sorceryPoints: 19,
            cantripsKnown: 6,
            preparedSpells: 21,
            metamagicOptions: 6,
            innateSorceryUses: 2
        },
        {
            levelRequired: 20,
            proficiencyBonus: 6,
            sorceryPoints: 20,
            cantripsKnown: 6,
            preparedSpells: 22,
            metamagicOptions: 6,
            innateSorceryUses: 2
        }
    ],
    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Cast Sorcerer spells using Charisma. Begin with four cantrips, two prepared level 1 spells, and two spell slots. Automatically prepared subclass spells do not occupy preparation selections."
                },
                {
                    skillName: "Innate Sorcery",
                    description: "Release your innate magic to strengthen Sorcerer spells, increasing their saving throw DC and granting Advantage on their spell attack rolls.",
                    actionType: "Bonus Action",
                    spellSaveDCBonus: 1,
                    spellAttackAdvantage: true,
                    durationMinutes: 1,
                    uses: 2,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Font of Magic",
                    description: "Gain a pool of Sorcery Points for Metamagic, magical abilities, and spell-slot conversion. Your normal maximum equals your Sorcerer level.",
                    resource: "sorceryPoints",
                    maximumResourceFormula: "sorcererLevel",
                    recovery: "Long Rest",
                    abilities: [
                        {
                            skillName: "Convert Spell Slots",
                            description: "Consume an available spell slot to restore Sorcery Points matching the slot's level.",
                            actionType: "No Action Required",
                            resourceRestorationFormula: "spellSlotLevel"
                        },
                        {
                            skillName: "Create Spell Slots",
                            description: "Purchase temporary spell slots with Sorcery Points. Created slots expire upon completing a Long Rest.",
                            actionType: "Bonus Action",
                            maximumSpellSlotLevel: 5,
                            conversionCosts: [
                                {
                                    levelRequired: 2,
                                    spellSlotLevel: 1,
                                    sorceryPointCost: 2
                                },
                                {
                                    levelRequired: 3,
                                    spellSlotLevel: 2,
                                    sorceryPointCost: 3
                                },
                                {
                                    levelRequired: 5,
                                    spellSlotLevel: 3,
                                    sorceryPointCost: 5
                                },
                                {
                                    levelRequired: 7,
                                    spellSlotLevel: 4,
                                    sorceryPointCost: 6
                                },
                                {
                                    levelRequired: 9,
                                    spellSlotLevel: 5,
                                    sorceryPointCost: 7
                                }
                            ]
                        }
                    ]
                },
                {
                    skillName: "Metamagic",
                    description: "Select two options that modify spells by consuming Sorcery Points. Normally only one applies per casting, with specified exceptions. Exchange one selection when gaining a Sorcerer level.",
                    optionsKnown: 2,
                    resource: "sorceryPoints",
                    options: [
                        {
                            skillName: "Careful Spell",
                            description: "Protect selected creatures by guaranteeing successful saves and eliminating damage that a successful save would otherwise halve.",
                            sorceryPointCost: 1,
                            targetCountFormula: "Math.max(1, charismaModifier)"
                        },
                        {
                            skillName: "Distant Spell",
                            description: "Double eligible spell ranges of at least 5 feet, or convert Touch range to 30 feet.",
                            sorceryPointCost: 1,
                            rangeMultiplier: 2,
                            minimumEligibleRangeFeet: 5,
                            touchRangeFeet: 30
                        },
                        {
                            skillName: "Empowered Spell",
                            description: "Reroll selected spell damage dice and retain the replacement results. May accompany another Metamagic option.",
                            sorceryPointCost: 1,
                            rerollCountFormula: "Math.max(1, charismaModifier)",
                            allowsAdditionalMetamagic: true
                        },
                        {
                            skillName: "Extended Spell",
                            description: "Double eligible spell durations, up to 24 hours. Gain Advantage on Concentration maintenance saves for the modified spell.",
                            sorceryPointCost: 1,
                            minimumDurationMinutes: 1,
                            durationMultiplier: 2,
                            maximumDurationHours: 24,
                            concentrationSaveAdvantage: true
                        },
                        {
                            skillName: "Heightened Spell",
                            description: "Impose Disadvantage on one target's saving throws against the modified spell.",
                            sorceryPointCost: 2,
                            targetCount: 1
                        },
                        {
                            skillName: "Quickened Spell",
                            description: "Change an action-based spell into a Bonus Action casting. Other level 1 or higher spells cannot be cast on that turn.",
                            sorceryPointCost: 2,
                            originalCastingTime: "Action",
                            modifiedCastingTime: "Bonus Action"
                        },
                        {
                            skillName: "Seeking Spell",
                            description: "Reroll a missed spell attack and accept the replacement result. Compatible with another Metamagic option.",
                            sorceryPointCost: 1,
                            allowsAdditionalMetamagic: true
                        },
                        {
                            skillName: "Subtle Spell",
                            description: "Remove spell components except materials with a specified price or materials consumed during casting.",
                            sorceryPointCost: 1,
                            removedComponents: ["V", "S", "M"],
                            preservesConsumedMaterials: true,
                            preservesCostlyMaterials: true
                        },
                        {
                            skillName: "Transmuted Spell",
                            description: "Replace an eligible damage type with another type from the same list.",
                            sorceryPointCost: 1,
                            damageTypeOptions: [
                                "Acid",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Poison",
                                "Thunder"
                            ]
                        },
                        {
                            skillName: "Twinned Spell",
                            description: "Increase a spell's effective casting level by one when upcasting that spell would add another creature as a target.",
                            sorceryPointCost: 1,
                            effectiveSpellLevelIncrease: 1
                        }
                    ]
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Sorcerer Subclass",
                    description: "Select a magical origin that provides additional powers.",
                    subclassFeatureLevels: [3, 6, 14, 18]
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                },
                {
                    skillName: "Additional Cantrip",
                    description: "Learn one more Sorcerer cantrip.",
                    cantripsKnown: 5
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Sorcerous Restoration",
                    description: "Once per Long Rest, completing a Short Rest restores up to half your Sorcerer level in spent Sorcery Points, rounded down.",
                    resourceRestorationFormula: "Math.floor(sorcererLevel / 2)",
                    trigger: "Short Rest",
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 6,
            skills: []
        },
        {
            levelRequired: 7,
            skills: [
                {
                    skillName: "Sorcery Incarnate",
                    description: "When Innate Sorcery has no remaining uses, spend two Sorcery Points to activate it. During its effect, combine up to two Metamagic options on a casting.",
                    alternativeResource: "sorceryPoints",
                    alternativeResourceCost: 2,
                    maximumMetamagicOptions: 2,
                    requiresInnateSorcery: true
                }
            ]
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Additional Metamagic",
                    description: "Select two additional Metamagic options.",
                    additionalOptions: 2,
                    metamagicOptions: 4
                },
                {
                    skillName: "Additional Cantrip",
                    description: "Learn one more Sorcerer cantrip.",
                    cantripsKnown: 6
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: []
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Select the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: [
                {
                    skillName: "Additional Metamagic",
                    description: "Select two further Metamagic options.",
                    additionalOptions: 2,
                    metamagicOptions: 6
                }
            ]
        },
        {
            levelRequired: 18,
            skills: []
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Select an eligible Epic Boon feat or another feat."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Arcane Apotheosis",
                    description: "During Innate Sorcery, activate one Metamagic option for free on each of your turns.",
                    freeMetamagicOptionsPerTurn: 1,
                    requiresInnateSorcery: true
                }
            ]
        }
    ],
    subClasses: [
        {
            subClassName: "Aberrant Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Arms of Hadar",
                        "Calm Emotions",
                        "Detect Thoughts",
                        "Dissonant Whispers",
                        "Mind Sliver"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Hunger of Hadar",
                        "Sending"
                    ]
                },
                {
                    levelRequired: 7,
                    spells: [
                        "Evard's Black Tentacles",
                        "Summon Aberration"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: [
                        "Rary's Telepathic Bond",
                        "Telekinesis"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Psionic Spells",
                            description: "Automatically prepare the spells and cantrip specified in subclassSpells."
                        },
                        {
                            skillName: "Telepathic Speech",
                            description: "Connect mentally to a visible creature within 30 feet. Communication requires a mutually understood language and remains possible across a Charisma-based distance. Creating a different connection ends the previous one.",
                            actionType: "Bonus Action",
                            activationRangeFeet: 30,
                            communicationRangeMilesFormula: "Math.max(1, charismaModifier)",
                            durationMinutesFormula: "sorcererLevel"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Psionic Sorcery",
                            description: "Cast leveled Psionic Spells using points matching their spell level instead of spell slots. Component requirements are waived except for priced or consumed materials.",
                            resource: "sorceryPoints",
                            resourceCostFormula: "spellLevel",
                            removedComponents: ["V", "S", "M"],
                            preservesConsumedMaterials: true,
                            preservesCostlyMaterials: true
                        },
                        {
                            skillName: "Psychic Defenses",
                            description: "Gain Psychic resistance and saving throw Advantage against charm and fear.",
                            damageResistances: ["Psychic"],
                            conditionSaveAdvantage: [
                                "Charmed",
                                "Frightened"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Revelation in Flesh",
                            description: "Transform for ten minutes, purchasing one distinct adaptation per Sorcery Point.",
                            actionType: "Bonus Action",
                            durationMinutes: 10,
                            resource: "sorceryPoints",
                            options: [
                                {
                                    skillName: "Aquatic Adaptation",
                                    description: "Breathe underwater and swim at twice your Speed.",
                                    resourceCost: 1,
                                    swimmingSpeedFormula: "speed * 2",
                                    underwaterBreathing: true
                                },
                                {
                                    skillName: "Glistening Flight",
                                    description: "Gain hovering flight matching your Speed.",
                                    resourceCost: 1,
                                    flyingSpeedFormula: "speed",
                                    hover: true
                                },
                                {
                                    skillName: "See the Invisible",
                                    description: "Perceive Invisible creatures within 60 feet unless protected by Total Cover.",
                                    resourceCost: 1,
                                    rangeFeet: 60
                                },
                                {
                                    skillName: "Wormlike Movement",
                                    description: "Fit through one-inch openings and escape grapples or mundane restraints by spending 5 feet of movement.",
                                    resourceCost: 1,
                                    minimumOpeningInches: 1,
                                    escapeMovementCostFeet: 5
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Warping Implosion",
                            description: "Teleport to a visible empty space within 120 feet. Creatures within 30 feet of your departure point make Strength saves against Force damage and inward displacement; successful saves halve damage without displacement.",
                            actionType: "Magic Action",
                            teleportDistanceFeet: 120,
                            radiusFeet: 30,
                            damageDice: "3d10",
                            damageType: "Force",
                            savingThrow: "STR",
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 5
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Clockwork Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Aid",
                        "Alarm",
                        "Lesser Restoration",
                        "Protection from Evil and Good"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Dispel Magic",
                        "Protection from Energy"
                    ]
                },
                {
                    levelRequired: 7,
                    spells: [
                        "Freedom of Movement",
                        "Summon Construct"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: [
                        "Greater Restoration",
                        "Wall of Force"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Clockwork Spells",
                            description: "Automatically prepare the subclass spells and select a cosmetic manifestation of cosmic order."
                        },
                        {
                            skillName: "Restore Balance",
                            description: "React before a visible creature within range makes an advantaged or disadvantaged D20 roll, causing it to roll normally.",
                            actionType: "Reaction",
                            rangeFeet: 60,
                            usesFormula: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Bastion of Law",
                            description: "Purchase a ward of one to five d8s for yourself or a visible creature. Its recipient can spend those dice to reduce incoming damage. Replacing the ward or completing a Long Rest ends it.",
                            actionType: "Magic Action",
                            rangeFeet: 30,
                            resource: "sorceryPoints",
                            minimumResourceCost: 1,
                            maximumResourceCost: 5,
                            wardDice: "d8",
                            wardDiceCountFormula: "sorceryPointsSpent"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Trance of Order",
                            description: "For one minute, attackers cannot gain Advantage against you, and your D20 Tests can use a minimum natural result of 10.",
                            actionType: "Bonus Action",
                            durationMinutes: 1,
                            minimumD20Result: 10,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 5
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Clockwork Cavalcade",
                            description: "Summon intangible mechanisms that provide healing, object repair, and magical dispelling inside a cube.",
                            actionType: "Magic Action",
                            areaShape: "Cube",
                            areaSizeFeet: 30,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 7,
                            abilities: [
                                {
                                    skillName: "Heal",
                                    description: "Distribute a healing pool among selected creatures.",
                                    totalHealing: 100
                                },
                                {
                                    skillName: "Repair",
                                    description: "Restore damaged objects entirely inside the affected area."
                                },
                                {
                                    skillName: "Dispel",
                                    description: "End spells of level 6 or lower affecting selected creatures and objects.",
                                    maximumDispelSpellLevel: 6
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Draconic Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Alter Self",
                        "Chromatic Orb",
                        "Command",
                        "Dragon's Breath"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Fear",
                        "Fly"
                    ]
                },
                {
                    levelRequired: 7,
                    spells: [
                        "Arcane Eye",
                        "Charm Monster"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: [
                        "Legend Lore",
                        "Summon Dragon"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Draconic Resilience",
                            description: "Gain three maximum HP immediately and one per subsequent Sorcerer level. Your unarmored AC incorporates both Dexterity and Charisma.",
                            initialHitPointBonus: 3,
                            additionalHitPointsPerLevel: 1,
                            totalHitPointBonusFormula: "sorcererLevel",
                            armorClassFormula: "10 + dexterityModifier + charismaModifier",
                            requiresUnarmored: true
                        },
                        {
                            skillName: "Draconic Spells",
                            description: "Automatically prepare the spells in subclassSpells."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Elemental Affinity",
                            description: "Choose an elemental damage type. Gain its resistance and add Charisma to one damage roll of each spell dealing that type of damage.",
                            choose: 1,
                            damageTypeOptions: [
                                "Acid",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Poison"
                            ],
                            bonusDamageFormula: "charismaModifier"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Dragon Wings",
                            description: "Manifest wings that permit flight for one hour or until dismissed.",
                            actionType: "Bonus Action",
                            flyingSpeedFeet: 60,
                            durationMinutes: 60,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 3
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Dragon Companion",
                            description: "Cast Summon Dragon without material components, including one free casting per Long Rest. You may remove its Concentration requirement by shortening its duration to one minute.",
                            grantedSpells: ["Summon Dragon"],
                            freeCastings: 1,
                            recovery: "Long Rest",
                            alternativeDurationMinutes: 1,
                            removesMaterialComponents: true
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Wild Magic Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "2024"
            },
            subclassSpells: [],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Wild Magic Surge",
                            description: "Once per turn following a slotted Sorcerer spell, optionally roll a d20. A natural 20 generates an effect from the surge table. Surge-generated spells cannot receive Metamagic.",
                            triggerDice: "1d20",
                            triggerResult: 20,
                            surgeDice: "1d100",
                            maximumChecksPerTurn: 1,
                            allowsMetamagic: false
                        },
                        {
                            skillName: "Tides of Chaos",
                            description: "Choose Advantage before making a D20 Test. Restore this ability after a Long Rest or your next slotted Sorcerer spell, which automatically produces a surge.",
                            uses: 1,
                            grantsAdvantage: true,
                            recovery: "Long Rest",
                            alternativeRecovery: "Cast Sorcerer Spell Using Spell Slot",
                            triggersWildMagicSurge: true
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Bend Luck",
                            description: "React after another visible creature rolls a D20 Test. Modify its result positively or negatively using a d4.",
                            actionType: "Reaction",
                            modifierDice: "1d4",
                            resource: "sorceryPoints",
                            resourceCost: 1,
                            modifierOptions: [
                                "Bonus",
                                "Penalty"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Controlled Chaos",
                            description: "Generate two surge-table results and select either.",
                            surgeRollCount: 2,
                            choose: 1
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Tamed Surge",
                            description: "After a slotted Sorcerer spell, select an eligible surge effect rather than rolling. The final table entry is excluded, and any secondary random rolls remain mandatory.",
                            uses: 1,
                            recovery: "Long Rest",
                            excludedRollRanges: [
                                {
                                    minimum: 97,
                                    maximum: 100
                                }
                            ]
                        }
                    ]
                }
            ],
            wildMagicSurgeTable: {
                dice: "1d100",
                sourceTable: "Wild Magic Surge",
                referenceUrl: "https://www.dndbeyond.com/classes/2190884-sorcerer",
                entries: [
                    {
                        minimum: 1,
                        maximum: 4,
                        effectName: "Recurring Surge",
                        durationMinutes: 1
                    },
                    {
                        minimum: 5,
                        maximum: 8,
                        effectName: "Summoned Companion",
                        rangeFeet: 60,
                        durationMinutes: 1,
                        secondaryDice: "1d4",
                        summonOptions: [
                            "Modron Duodrone",
                            "Flumph",
                            "Modron Monodrone",
                            "Unicorn"
                        ]
                    },
                    {
                        minimum: 9,
                        maximum: 12,
                        effectName: "Regeneration",
                        healingPerTurn: 5,
                        durationMinutes: 1
                    },
                    {
                        minimum: 13,
                        maximum: 16,
                        effectName: "Weakened Spell Saves",
                        durationMinutes: 1
                    },
                    {
                        minimum: 17,
                        maximum: 20,
                        effectName: "Random Transformation",
                        secondaryDice: "1d8",
                        durationMinutes: 1,
                        transformationOptions: [
                            "Ethereal Music",
                            "Increased Size",
                            "Feather Beard",
                            "Shouting",
                            "Illusory Butterflies",
                            "Extra Eye",
                            "Pink Bubbles",
                            "Blue Skin"
                        ]
                    },
                    {
                        minimum: 21,
                        maximum: 24,
                        effectName: "Accelerated Casting",
                        modifiedCastingTime: "Bonus Action",
                        durationMinutes: 1
                    },
                    {
                        minimum: 25,
                        maximum: 28,
                        effectName: "Astral Displacement",
                        duration: "Through Next Turn"
                    },
                    {
                        minimum: 29,
                        maximum: 32,
                        effectName: "Maximum Spell Damage",
                        durationMinutes: 1,
                        triggers: 1
                    },
                    {
                        minimum: 33,
                        maximum: 36,
                        effectName: "Universal Damage Resistance",
                        durationMinutes: 1
                    },
                    {
                        minimum: 37,
                        maximum: 40,
                        effectName: "Potted Plant Transformation",
                        condition: "Incapacitated",
                        damageVulnerability: "All",
                        duration: "Until Next Turn Begins"
                    },
                    {
                        minimum: 41,
                        maximum: 44,
                        effectName: "Repeated Teleportation",
                        actionType: "Bonus Action",
                        teleportDistanceFeet: 20,
                        durationMinutes: 1
                    },
                    {
                        minimum: 45,
                        maximum: 48,
                        effectName: "Group Invisibility",
                        additionalTargets: 3,
                        rangeFeet: 30,
                        durationMinutes: 1
                    },
                    {
                        minimum: 49,
                        maximum: 52,
                        effectName: "Spectral Shield",
                        armorClassBonus: 2,
                        spellImmunities: ["Magic Missile"],
                        durationMinutes: 1
                    },
                    {
                        minimum: 53,
                        maximum: 56,
                        effectName: "Additional Action",
                        additionalActions: 1
                    },
                    {
                        minimum: 57,
                        maximum: 60,
                        effectName: "Random Spell",
                        secondaryDice: "1d10",
                        requiresConcentration: false,
                        spellOptions: [
                            "Confusion",
                            "Fireball",
                            "Fog Cloud",
                            "Fly",
                            "Grease",
                            "Levitate",
                            "Magic Missile",
                            "Mirror Image",
                            "Polymorph",
                            "See Invisibility"
                        ]
                    },
                    {
                        minimum: 61,
                        maximum: 64,
                        effectName: "Igniting Touch",
                        damageDice: "1d4",
                        damageType: "Fire",
                        durationMinutes: 1
                    },
                    {
                        minimum: 65,
                        maximum: 68,
                        effectName: "Reincarnation Protection",
                        durationMinutes: 60
                    },
                    {
                        minimum: 69,
                        maximum: 72,
                        effectName: "Sudden Fear",
                        condition: "Frightened"
                    },
                    {
                        minimum: 73,
                        maximum: 76,
                        effectName: "Instant Teleportation",
                        teleportDistanceFeet: 60
                    },
                    {
                        minimum: 77,
                        maximum: 80,
                        effectName: "Random Poisoning",
                        condition: "Poisoned",
                        rangeFeet: 60,
                        durationHoursFormula: "1d4"
                    },
                    {
                        minimum: 81,
                        maximum: 84,
                        effectName: "Blinding Radiance",
                        brightLightRadiusFeet: 30,
                        blindingRangeFeet: 5,
                        durationMinutes: 1
                    },
                    {
                        minimum: 85,
                        maximum: 88,
                        effectName: "Life Drain",
                        targetCount: 3,
                        rangeFeet: 30,
                        damageDice: "1d10",
                        damageType: "Necrotic",
                        healingFormula: "totalDamageDealt"
                    },
                    {
                        minimum: 89,
                        maximum: 92,
                        effectName: "Lightning Discharge",
                        targetCount: 3,
                        rangeFeet: 30,
                        damageDice: "4d10",
                        damageType: "Lightning"
                    },
                    {
                        minimum: 93,
                        maximum: 96,
                        effectName: "Piercing Vulnerability",
                        damageVulnerability: ["Piercing"],
                        radiusFeet: 30,
                        durationMinutes: 1
                    },
                    {
                        minimum: 97,
                        maximum: 100,
                        effectName: "Wild Restoration",
                        secondaryDice: "1d6",
                        selectableWithTamedSurge: false,
                        restorationOptions: [
                            "Self Healing (2d10)",
                            "Ally Healing (2d10)",
                            "Restore Self Spell Slot",
                            "Restore Ally Spell Slot",
                            "Restore All Sorcery Points",
                            "Combined Transformations"
                        ]
                    }
                ]
            }
        },
        {
            subClassName: "Spellfire Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025,
                ruleset: "2024"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Cure Wounds",
                        "Guiding Bolt",
                        "Lesser Restoration",
                        "Scorching Ray"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Aura of Vitality",
                        "Dispel Magic"
                    ]
                },
                {
                    levelRequired: 7,
                    spells: [
                        "Fire Shield",
                        "Wall of Fire"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: [
                        "Greater Restoration",
                        "Flame Strike"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Spellfire Spells",
                            description: "Automatically prepare the spells in subclassSpells."
                        },
                        {
                            skillName: "Spellfire Burst",
                            description: "Once during your turn, spending Sorcery Points as part of a Magic or Bonus Action triggers a choice of protective or damaging magic.",
                            usesPerTurn: 1,
                            minimumSorceryPointsSpent: 1,
                            rangeFeet: 30,
                            options: [
                                {
                                    skillName: "Bolstering Flames",
                                    description: "Grant Temporary HP to yourself or a visible creature in range.",
                                    temporaryHitPointsFormula: "1d4 + charismaModifier"
                                },
                                {
                                    skillName: "Radiant Fire",
                                    description: "Inflict Fire or Radiant damage on a selected visible creature.",
                                    damageDice: "1d4",
                                    damageTypeOptions: [
                                        "Fire",
                                        "Radiant"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Absorb Spells",
                            description: "Permanently prepare Counterspell, restoring Sorcery Points whenever a target fails its saving throw against your casting.",
                            grantedSpells: ["Counterspell"],
                            resourceRestored: "sorceryPoints",
                            restorationDice: "1d4"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Honed Spellfire",
                            description: "Increase both Spellfire Burst options' effectiveness.",
                            affectedFeature: "Spellfire Burst",
                            temporaryHitPointsFormula: "1d4 + charismaModifier + sorcererLevel",
                            damageDice: "1d8"
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Crown of Spellfire",
                            description: "Enhance an activation of Innate Sorcery with flight, damage reduction, and magical protection for its duration.",
                            requiresInnateSorcery: true,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 5,
                            abilities: [
                                {
                                    skillName: "Burning Life Force",
                                    description: "Once per turn after an attack hits you, spend Hit Dice and subtract their rolled total from the incoming damage.",
                                    usesPerTurn: 1,
                                    resource: "hitDice",
                                    maximumResourceCostFormula: "Math.max(1, charismaModifier)"
                                },
                                {
                                    skillName: "Flight",
                                    description: "Gain hovering flight.",
                                    flyingSpeedFeet: 60,
                                    hover: true
                                },
                                {
                                    skillName: "Spell Avoidance",
                                    description: "Magical effects normally halved by a successful save instead deal zero damage on success and half on failure. Unavailable while Incapacitated.",
                                    successfulSaveDamageMultiplier: 0,
                                    failedSaveDamageMultiplier: 0.5
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            subClassName: "Shadow Sorcery",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",
            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026,
                ruleset: "2024"
            },
            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Bane",
                        "Darkness",
                        "Inflict Wounds",
                        "Pass Without Trace"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: [
                        "Hunger of Hadar",
                        "Nondetection"
                    ]
                },
                {
                    levelRequired: 7,
                    spells: [
                        "Greater Invisibility",
                        "Phantasmal Killer"
                    ]
                },
                {
                    levelRequired: 9,
                    spells: [
                        "Contagion",
                        "Creation"
                    ]
                }
            ],
            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Shadow Spells",
                            description: "Automatically prepare the spells in subclassSpells."
                        },
                        {
                            skillName: "Power of Shadow",
                            description: "Gain supernatural vision and resistance to being brought down in combat.",
                            abilities: [
                                {
                                    skillName: "Eyes of the Dark",
                                    description: "Gain Darkvision, Blindsight, and normal vision through magical Darkness created by your own spells.",
                                    darkvisionFeet: 120,
                                    blindsightFeet: 10,
                                    seesThroughOwnMagicalDarkness: true
                                },
                                {
                                    skillName: "Strength of the Grave",
                                    description: "When reduced to zero HP without instant death, attempt a Charisma save to replace your remaining HP with Sorcerer level plus Charisma modifier. A successful activation consumes its use.",
                                    savingThrow: "CHA",
                                    savingThrowDC: "5 + damageTaken",
                                    hitPointsFormula: "sorcererLevel + charismaModifier",
                                    uses: 1,
                                    consumeOnSuccess: true,
                                    recovery: "Long Rest"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Beasts of Ill Omen",
                            description: "Spend three Sorcery Points to summon a shadow beast without preparation, a slot, or materials. Enemies within 5 feet of it suffer Disadvantage on saves against your spells. Optionally remove Concentration for a one-minute casting, ending early if recast.",
                            actionType: "Bonus Action",
                            resource: "sorceryPoints",
                            resourceCost: 3,
                            grantedSpells: ["Summon Beast"],
                            savingThrowDisadvantageRadiusFeet: 5,
                            alternativeDurationMinutes: 1,
                            removesMaterialComponents: true
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Shadow Walk",
                            description: "Teleport between visible, unoccupied spaces in Dim Light or Darkness.",
                            actionType: "Bonus Action",
                            teleportDistanceFeet: 120,
                            requiredLighting: [
                                "Dim Light",
                                "Darkness"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 18,
                    skills: [
                        {
                            skillName: "Umbral Form",
                            description: "Enhance Innate Sorcery by transforming into a shadow form, retaining the benefits until Innate Sorcery ends or you dismiss the form.",
                            requiresInnateSorcery: true,
                            uses: 1,
                            recovery: "Long Rest",
                            alternativeRecoveryResource: "sorceryPoints",
                            alternativeRecoveryCost: 6,
                            abilities: [
                                {
                                    skillName: "Incorporeal Movement",
                                    description: "Traverse creatures and objects as Difficult Terrain. Finishing a turn within either inflicts Force damage.",
                                    damageDice: "1d10",
                                    damageType: "Force"
                                },
                                {
                                    skillName: "Shadow Resilience",
                                    description: "Gain resistance to every standard damage type except Force and Radiant.",
                                    damageResistances: [
                                        "Acid",
                                        "Bludgeoning",
                                        "Cold",
                                        "Fire",
                                        "Lightning",
                                        "Necrotic",
                                        "Piercing",
                                        "Poison",
                                        "Psychic",
                                        "Slashing",
                                        "Thunder"
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
} , {
    className: "Warlock",
    classOrigin: "Official",
    hitDice: 8,
    primaryAttributes: ["CHA"],
    spellAttribute: "CHA",

    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "D&D 5e 2024",
        publisher: "Wizards of the Coast"
    },

    hitPoints: {
        firstLevel: 8,
        higherLevels: 5,
        abilityModifier: "CON"
    },

    proficiencies: {
        savingThrows: ["WIS", "CHA"],
        armor: ["Light Armor"],
        weapons: ["Simple Weapons"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Arcana",
                "Deception",
                "History",
                "Intimidation",
                "Investigation",
                "Nature",
                "Religion"
            ]
        }
    },

    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    { itemName: "Leather Armor", quantity: 1 },
                    { itemName: "Sickle", quantity: 1 },
                    { itemName: "Dagger", quantity: 2 },
                    { itemName: "Arcane Focus (Orb)", quantity: 1 },
                    { itemName: "Book (Occult Lore)", quantity: 1 },
                    { itemName: "Scholar's Pack", quantity: 1 }
                ],
                goldGP: 15
            },
            {
                optionId: "B",
                items: [],
                goldGP: 100
            }
        ]
    },

    multiclassing: {
        prerequisites: {
            CHA: 13
        },
        proficienciesGained: {
            armor: ["Light Armor"],
            weapons: [],
            tools: [],
            skills: []
        },
        spellcastingContribution: 0,
        pactMagic: true,
        description: "Pact Magic slots progress independently from standard multiclass spellcasting slots. Either type of slot can be used to cast eligible prepared spells obtained from the other spellcasting feature."
    },

    spellcasting: {
        castingType: "Pact Magic",
        spellAttribute: "CHA",
        spellSaveDC: "8 + proficiencyBonus + charismaModifier",
        spellAttackModifier: "proficiencyBonus + charismaModifier",
        spellcastingFocus: ["Arcane Focus"],
        ritualCasting: true,
        preparedSpells: true,
        maximumPactMagicSpellLevel: 5,
        maximumMysticArcanumSpellLevel: 9,
        initialCantrips: 2,
        initialPreparedSpells: 2,
        cantripReplacementOnLevelUp: 1,
        spellReplacementOnLevelUp: 1,
        subclassSpellsCountAgainstPreparedSpells: false,
        spellPreparationRecovery: "Level Up"
    },

    spellSlots: {
        castingType: "Pact Magic",
        recovery: ["Short Rest", "Long Rest"],
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        levels: [
            { levelRequired: 1, slots: [1,0,0,0,0,0,0,0,0] },
            { levelRequired: 2, slots: [2,0,0,0,0,0,0,0,0] },
            { levelRequired: 3, slots: [0,2,0,0,0,0,0,0,0] },
            { levelRequired: 4, slots: [0,2,0,0,0,0,0,0,0] },
            { levelRequired: 5, slots: [0,0,2,0,0,0,0,0,0] },
            { levelRequired: 6, slots: [0,0,2,0,0,0,0,0,0] },
            { levelRequired: 7, slots: [0,0,0,2,0,0,0,0,0] },
            { levelRequired: 8, slots: [0,0,0,2,0,0,0,0,0] },
            { levelRequired: 9, slots: [0,0,0,0,2,0,0,0,0] },
            { levelRequired: 10, slots: [0,0,0,0,2,0,0,0,0] },
            { levelRequired: 11, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 12, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 13, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 14, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 15, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 16, slots: [0,0,0,0,3,0,0,0,0] },
            { levelRequired: 17, slots: [0,0,0,0,4,0,0,0,0] },
            { levelRequired: 18, slots: [0,0,0,0,4,0,0,0,0] },
            { levelRequired: 19, slots: [0,0,0,0,4,0,0,0,0] },
            { levelRequired: 20, slots: [0,0,0,0,4,0,0,0,0] }
        ]
    },

    mysticArcanum: [
        {
            levelRequired: 11,
            spellLevel: 6,
            spellsSelected: 1,
            uses: 1,
            recovery: "Long Rest"
        },
        {
            levelRequired: 13,
            spellLevel: 7,
            spellsSelected: 1,
            uses: 1,
            recovery: "Long Rest"
        },
        {
            levelRequired: 15,
            spellLevel: 8,
            spellsSelected: 1,
            uses: 1,
            recovery: "Long Rest"
        },
        {
            levelRequired: 17,
            spellLevel: 9,
            spellsSelected: 1,
            uses: 1,
            recovery: "Long Rest"
        }
    ],

    progression: [
        { level: 1, proficiencyBonus: 2, eldritchInvocations: 1, cantripsKnown: 2, preparedSpells: 2, pactMagicSlots: 1, pactMagicSlotLevel: 1, mysticArcanum: [] },
        { level: 2, proficiencyBonus: 2, eldritchInvocations: 3, cantripsKnown: 2, preparedSpells: 3, pactMagicSlots: 2, pactMagicSlotLevel: 1, mysticArcanum: [] },
        { level: 3, proficiencyBonus: 2, eldritchInvocations: 3, cantripsKnown: 2, preparedSpells: 4, pactMagicSlots: 2, pactMagicSlotLevel: 2, mysticArcanum: [] },
        { level: 4, proficiencyBonus: 2, eldritchInvocations: 3, cantripsKnown: 3, preparedSpells: 5, pactMagicSlots: 2, pactMagicSlotLevel: 2, mysticArcanum: [] },
        { level: 5, proficiencyBonus: 3, eldritchInvocations: 5, cantripsKnown: 3, preparedSpells: 6, pactMagicSlots: 2, pactMagicSlotLevel: 3, mysticArcanum: [] },
        { level: 6, proficiencyBonus: 3, eldritchInvocations: 5, cantripsKnown: 3, preparedSpells: 7, pactMagicSlots: 2, pactMagicSlotLevel: 3, mysticArcanum: [] },
        { level: 7, proficiencyBonus: 3, eldritchInvocations: 6, cantripsKnown: 3, preparedSpells: 8, pactMagicSlots: 2, pactMagicSlotLevel: 4, mysticArcanum: [] },
        { level: 8, proficiencyBonus: 3, eldritchInvocations: 6, cantripsKnown: 3, preparedSpells: 9, pactMagicSlots: 2, pactMagicSlotLevel: 4, mysticArcanum: [] },
        { level: 9, proficiencyBonus: 4, eldritchInvocations: 7, cantripsKnown: 3, preparedSpells: 10, pactMagicSlots: 2, pactMagicSlotLevel: 5, mysticArcanum: [] },
        { level: 10, proficiencyBonus: 4, eldritchInvocations: 7, cantripsKnown: 4, preparedSpells: 10, pactMagicSlots: 2, pactMagicSlotLevel: 5, mysticArcanum: [] },
        { level: 11, proficiencyBonus: 4, eldritchInvocations: 7, cantripsKnown: 4, preparedSpells: 11, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6] },
        { level: 12, proficiencyBonus: 4, eldritchInvocations: 8, cantripsKnown: 4, preparedSpells: 11, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6] },
        { level: 13, proficiencyBonus: 5, eldritchInvocations: 8, cantripsKnown: 4, preparedSpells: 12, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6,7] },
        { level: 14, proficiencyBonus: 5, eldritchInvocations: 8, cantripsKnown: 4, preparedSpells: 12, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6,7] },
        { level: 15, proficiencyBonus: 5, eldritchInvocations: 9, cantripsKnown: 4, preparedSpells: 13, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8] },
        { level: 16, proficiencyBonus: 5, eldritchInvocations: 9, cantripsKnown: 4, preparedSpells: 13, pactMagicSlots: 3, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8] },
        { level: 17, proficiencyBonus: 6, eldritchInvocations: 9, cantripsKnown: 4, preparedSpells: 14, pactMagicSlots: 4, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8,9] },
        { level: 18, proficiencyBonus: 6, eldritchInvocations: 10, cantripsKnown: 4, preparedSpells: 14, pactMagicSlots: 4, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8,9] },
        { level: 19, proficiencyBonus: 6, eldritchInvocations: 10, cantripsKnown: 4, preparedSpells: 15, pactMagicSlots: 4, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8,9] },
        { level: 20, proficiencyBonus: 6, eldritchInvocations: 10, cantripsKnown: 4, preparedSpells: 15, pactMagicSlots: 4, pactMagicSlotLevel: 5, mysticArcanum: [6,7,8,9] }
    ],

    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Eldritch Invocations",
                    description: "Select supernatural abilities from the Eldritch Invocations list. Additional selections unlock according to class progression. At each Warlock level, one invocation may be exchanged, provided all prerequisites remain satisfied.",
                    replacementOnLevelUp: 1
                },
                {
                    skillName: "Pact Magic",
                    description: "Cast Charisma-based Warlock spells using Pact Magic slots. All available Pact Magic slots share the same spell level and refresh after either type of rest."
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Magical Cunning",
                    description: "Complete a one-minute magical ceremony to restore up to half your maximum Pact Magic slots, rounded upward.",
                    castingTime: "1 Minute",
                    uses: 1,
                    recovery: "Long Rest",
                    slotsRecovered: "Math.ceil(maxPactMagicSlots / 2)"
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Warlock Subclass",
                    description: "Select an Otherworldly Patron. Patron abilities become available at Warlock levels 3, 6, 10, and 14."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: []
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Unlock the sixth-level feature of your selected patron."
                }
            ]
        },
        {
            levelRequired: 7,
            skills: []
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: [
                {
                    skillName: "Contact Patron",
                    description: "Contact Other Plane is permanently prepared. Once per Long Rest, cast it without using a slot to speak with your patron, automatically passing its saving throw.",
                    spellsGranted: ["Contact Other Plane"],
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Unlock the tenth-level feature of your selected patron."
                }
            ]
        },
        {
            levelRequired: 11,
            skills: [
                {
                    skillName: "Mystic Arcanum (Level 6)",
                    description: "Select a sixth-level Warlock spell that can be cast once per Long Rest without using a spell slot. At level-up, one arcanum may be exchanged for another Warlock spell of matching spell level.",
                    spellLevel: 6,
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: [
                {
                    skillName: "Mystic Arcanum (Level 7)",
                    description: "Select an additional arcanum from seventh-level Warlock spells.",
                    spellLevel: 7,
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Unlock the fourteenth-level feature of your selected patron."
                }
            ]
        },
        {
            levelRequired: 15,
            skills: [
                {
                    skillName: "Mystic Arcanum (Level 8)",
                    description: "Select an additional arcanum from eighth-level Warlock spells.",
                    spellLevel: 8,
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Gain the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: [
                {
                    skillName: "Mystic Arcanum (Level 9)",
                    description: "Select an additional arcanum from ninth-level Warlock spells.",
                    spellLevel: 9,
                    uses: 1,
                    recovery: "Long Rest"
                }
            ]
        },
        {
            levelRequired: 18,
            skills: []
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Select an eligible Epic Boon feat or another qualifying feat."
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Eldritch Master",
                    description: "Magical Cunning now restores every expended Pact Magic slot.",
                    slotsRecovered: "maxPactMagicSlots"
                }
            ]
        }
    ],

    eldritchInvocations: [
        {
            skillName: "Agonizing Blast",
            levelRequired: 2,
            prerequisites: ["Damaging Warlock Cantrip"],
            repeatable: true,
            description: "Select a damaging Warlock cantrip. Its damage rolls receive a bonus equal to your Charisma modifier. Repeated selections must affect different cantrips."
        },
        {
            skillName: "Armor of Shadows",
            levelRequired: 1,
            prerequisites: [],
            repeatable: false,
            description: "Cast Mage Armor on yourself at will with no spell-slot cost.",
            spellsGranted: ["Mage Armor"]
        },
        {
            skillName: "Ascendant Step",
            levelRequired: 5,
            prerequisites: [],
            repeatable: false,
            description: "Cast Levitate on yourself at will with no spell-slot cost.",
            spellsGranted: ["Levitate"]
        },
        {
            skillName: "Devil's Sight",
            levelRequired: 2,
            prerequisites: [],
            repeatable: false,
            description: "Normal vision extends through magical and nonmagical darkness and dim lighting for 120 feet.",
            range: 120
        },
        {
            skillName: "Devouring Blade",
            levelRequired: 12,
            prerequisites: ["Thirsting Blade"],
            repeatable: false,
            description: "Thirsting Blade allows three pact weapon attacks during your Attack action rather than two.",
            attacksPerAction: 3
        },
        {
            skillName: "Eldritch Mind",
            levelRequired: 1,
            prerequisites: [],
            repeatable: false,
            description: "Gain Advantage on Constitution saves for maintaining spell Concentration."
        },
        {
            skillName: "Eldritch Smite",
            levelRequired: 5,
            prerequisites: ["Pact of the Blade"],
            repeatable: false,
            description: "After a pact weapon hit, spend a Pact Magic slot for additional Force damage of 1d8 plus 1d8 per slot level. A target of Huge size or smaller can also be knocked Prone. Limited to one activation each turn.",
            damageType: "Force",
            damageFormula: "(1 + spellSlotLevel)d8",
            usesPerTurn: 1
        },
        {
            skillName: "Eldritch Spear",
            levelRequired: 2,
            prerequisites: ["Damaging Warlock Cantrip with Range of 10 Feet or More"],
            repeatable: true,
            description: "Extend the range of a selected eligible cantrip by 30 feet per Warlock level. Select a different cantrip for each additional acquisition.",
            rangeIncrease: "30 * warlockLevel"
        },
        {
            skillName: "Fiendish Vigor",
            levelRequired: 2,
            prerequisites: [],
            repeatable: false,
            description: "Cast False Life on yourself at will, using the maximum possible value for its temporary hit point die.",
            spellsGranted: ["False Life"]
        },
        {
            skillName: "Gaze of Two Minds",
            levelRequired: 5,
            prerequisites: [],
            repeatable: false,
            description: "Use a Bonus Action and touch a willing creature to access its senses through the end of your following turn. Maintain the connection with subsequent Bonus Actions while sharing a plane. Within 60 feet of each other, either creature's position can serve as your spellcasting origin."
        },
        {
            skillName: "Gift of the Depths",
            levelRequired: 5,
            prerequisites: [],
            repeatable: false,
            description: "Breathe underwater and obtain a swimming speed matching your normal Speed. Cast Water Breathing once per Long Rest without a slot.",
            spellsGranted: ["Water Breathing"],
            uses: 1,
            recovery: "Long Rest"
        },
        {
            skillName: "Gift of the Protectors",
            levelRequired: 9,
            prerequisites: ["Pact of the Tome"],
            repeatable: false,
            description: "Your Book of Shadows holds a protected names list with capacity equal to your Charisma modifier, minimum one. A named creature that would fall to 0 HP without dying outright remains at 1 HP instead. This protection triggers only once collectively per Long Rest. Adding a name takes an action; erasing one takes your Magic action.",
            maximumProtectedCreatures: "Math.max(1, charismaModifier)",
            uses: 1,
            recovery: "Long Rest"
        },
        {
            skillName: "Investment of the Chain Master",
            levelRequired: 5,
            prerequisites: ["Pact of the Chain"],
            repeatable: false,
            description: "Enhance your familiar with a 40-foot flying or swimming speed. Command attacks through a Bonus Action, convert its physical damage to Radiant or Necrotic damage, substitute your spell save DC for its own, and use your Reaction to give it Resistance against incoming damage."
        },
        {
            skillName: "Lessons of the First Ones",
            levelRequired: 2,
            prerequisites: [],
            repeatable: true,
            description: "Acquire an Origin feat. Additional selections must grant different feats."
        },
        {
            skillName: "Lifedrinker",
            levelRequired: 9,
            prerequisites: ["Pact of the Blade"],
            repeatable: false,
            description: "One pact weapon hit per turn can inflict an additional 1d6 Necrotic, Psychic, or Radiant damage. You may also spend and roll one Hit Die to heal yourself by its result plus your Constitution modifier, with at least 1 HP restored.",
            damageDice: "1d6",
            damageTypes: ["Necrotic", "Psychic", "Radiant"],
            usesPerTurn: 1
        },
        {
            skillName: "Mask of Many Faces",
            levelRequired: 2,
            prerequisites: [],
            repeatable: false,
            description: "Cast Disguise Self at will without consuming a spell slot.",
            spellsGranted: ["Disguise Self"]
        },
        {
            skillName: "Master of Myriad Forms",
            levelRequired: 5,
            prerequisites: [],
            repeatable: false,
            description: "Cast Alter Self at will without consuming a spell slot.",
            spellsGranted: ["Alter Self"]
        },
        {
            skillName: "Misty Visions",
            levelRequired: 2,
            prerequisites: [],
            repeatable: false,
            description: "Cast Silent Image at will without consuming a spell slot.",
            spellsGranted: ["Silent Image"]
        },
        {
            skillName: "One with Shadows",
            levelRequired: 5,
            prerequisites: [],
            repeatable: false,
            description: "While occupying dim light or darkness, cast Invisibility on yourself without spending a spell slot.",
            spellsGranted: ["Invisibility"]
        },
        {
            skillName: "Otherworldly Leap",
            levelRequired: 2,
            prerequisites: [],
            repeatable: false,
            description: "Cast Jump on yourself at will without consuming a spell slot.",
            spellsGranted: ["Jump"]
        },
        {
            skillName: "Pact of the Blade",
            levelRequired: 1,
            prerequisites: [],
            repeatable: false,
            description: "Use a Bonus Action to summon and bond with a simple or martial melee weapon, or bond with an eligible magic weapon you touch. Gain proficiency with it and use it as your spellcasting focus. Charisma may replace Strength or Dexterity on its attack and damage rolls. Its damage can be converted to Necrotic, Psychic, or Radiant. The bond breaks upon death, rebonding, or separation beyond 5 feet for at least one minute.",
            activationType: "Bonus Action",
            attackAttribute: "CHA",
            spellcastingFocus: true,
            damageTypes: ["Original", "Necrotic", "Psychic", "Radiant"]
        },
        {
            skillName: "Pact of the Chain",
            levelRequired: 1,
            prerequisites: [],
            repeatable: false,
            description: "Learn Find Familiar and cast it using a Magic action without a spell slot. Access additional familiar forms. During your Attack action, trade one attack for an attack made by your familiar using its Reaction.",
            spellsGranted: ["Find Familiar"],
            additionalFamiliarForms: [
                "Imp",
                "Pseudodragon",
                "Quasit",
                "Skeleton",
                "Slaad Tadpole",
                "Sphinx of Wonder",
                "Sprite",
                "Venomous Snake"
            ]
        },
        {
            skillName: "Pact of the Tome",
            levelRequired: 1,
            prerequisites: [],
            repeatable: false,
            description: "Create a Book of Shadows following a Short or Long Rest. Select three cantrips and two first-level ritual spells from any class. These must be spells you do not already have prepared. They function as prepared Warlock spells while you carry the book, which can serve as a spellcasting focus. Your previous book disappears when replaced.",
            cantripsGranted: 3,
            ritualSpellsGranted: 2,
            ritualSpellLevel: 1,
            spellcastingFocus: true
        },
        {
            skillName: "Repelling Blast",
            levelRequired: 2,
            prerequisites: ["Damaging Warlock Cantrip Requiring an Attack Roll"],
            repeatable: true,
            description: "Select an eligible Warlock cantrip. A successful attack with it can push a Large or smaller target up to 10 feet away from you. Select different cantrips for additional acquisitions.",
            pushDistance: 10,
            maximumTargetSize: "Large"
        },
        {
            skillName: "Thirsting Blade",
            levelRequired: 5,
            prerequisites: ["Pact of the Blade"],
            repeatable: false,
            description: "Make two pact weapon attacks per Attack action on your turn.",
            attacksPerAction: 2
        },
        {
            skillName: "Visions of Distant Realms",
            levelRequired: 9,
            prerequisites: [],
            repeatable: false,
            description: "Cast Arcane Eye at will without consuming a spell slot.",
            spellsGranted: ["Arcane Eye"]
        },
        {
            skillName: "Whispers of the Grave",
            levelRequired: 7,
            prerequisites: [],
            repeatable: false,
            description: "Cast Speak with Dead at will without consuming a spell slot.",
            spellsGranted: ["Speak with Dead"]
        },
        {
            skillName: "Witch Sight",
            levelRequired: 15,
            prerequisites: [],
            repeatable: false,
            description: "Gain Truesight extending 30 feet.",
            senses: {
                truesight: 30
            }
        }
    ],

    subClasses: [
        {
            subClassName: "Archfey Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Calm Emotions",
                        "Faerie Fire",
                        "Misty Step",
                        "Phantasmal Force",
                        "Sleep"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Blink", "Plant Growth"]
                },
                {
                    levelRequired: 7,
                    spells: ["Dominate Beast", "Greater Invisibility"]
                },
                {
                    levelRequired: 9,
                    spells: ["Dominate Person", "Seeming"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Archfey Spells",
                            description: "Patron spells unlock automatically and do not occupy regular prepared spell selections."
                        },
                        {
                            skillName: "Steps of the Fey",
                            description: "Gain free Misty Step castings equal to your Charisma modifier, minimum one, per Long Rest. Select a special effect whenever you cast Misty Step.",
                            uses: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest",
                            options: [
                                {
                                    skillName: "Refreshing Step",
                                    description: "After teleporting, grant 1d10 temporary HP to yourself or a visible creature within 10 feet.",
                                    temporaryHitPoints: "1d10"
                                },
                                {
                                    skillName: "Taunting Step",
                                    description: "Creatures within 5 feet of your departure point attempt Wisdom saves. Failure imposes Disadvantage on attacks against targets other than you until your next turn begins.",
                                    savingThrow: "WIS"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Misty Escape",
                            description: "Taking damage permits a Reaction casting of Misty Step. Two additional teleportation effects become available.",
                            activationType: "Reaction",
                            options: [
                                {
                                    skillName: "Disappearing Step",
                                    description: "Become Invisible until your next turn begins, or until you attack, inflict damage, or cast a spell."
                                },
                                {
                                    skillName: "Dreadful Step",
                                    description: "Creatures within 5 feet of either your arrival or departure point attempt Wisdom saves or suffer 2d10 Psychic damage.",
                                    damageDice: "2d10",
                                    damageType: "Psychic",
                                    savingThrow: "WIS"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Beguiling Defenses",
                            description: "Become immune to Charmed. React to an attack from a visible enemy by halving its damage, rounding down. The attacker makes a Wisdom save or receives Psychic damage matching the damage you suffered. Recharge after a Long Rest or by spending a Pact Magic slot.",
                            immunities: ["Charmed"],
                            activationType: "Reaction",
                            savingThrow: "WIS",
                            uses: 1,
                            recovery: ["Long Rest", "Pact Magic Slot"]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Bewitching Magic",
                            description: "After casting an Enchantment or Illusion spell with an action and spell slot, include a free casting of Misty Step within that action."
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Celestial Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Aid",
                        "Cure Wounds",
                        "Guiding Bolt",
                        "Lesser Restoration",
                        "Light",
                        "Sacred Flame"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Daylight", "Revivify"]
                },
                {
                    levelRequired: 7,
                    spells: ["Guardian of Faith", "Wall of Fire"]
                },
                {
                    levelRequired: 9,
                    spells: ["Greater Restoration", "Summon Celestial"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Celestial Spells",
                            description: "Automatically prepare the listed celestial spells independently of your regular spell selections."
                        },
                        {
                            skillName: "Healing Light",
                            description: "Spend healing dice as a Bonus Action to restore HP to yourself or a visible creature within 60 feet. The pool contains a number of d6s equal to your Warlock level plus one. Each activation may spend up to your Charisma modifier in dice, minimum one.",
                            activationType: "Bonus Action",
                            healingDice: "d6",
                            dicePool: "warlockLevel + 1",
                            maximumDicePerUse: "Math.max(1, charismaModifier)",
                            range: 60,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Radiant Soul",
                            description: "Gain Radiant resistance. Once on each turn, add your Charisma modifier to Fire or Radiant spell damage against one affected target.",
                            resistances: ["Radiant"],
                            damageBonus: "charismaModifier",
                            usesPerTurn: 1
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Celestial Resilience",
                            description: "Completing either rest type or using Magical Cunning grants temporary HP to you and up to five visible creatures. Your amount is your Warlock level plus Charisma modifier; each ally receives half your Warlock level, rounded down, plus Charisma modifier.",
                            selfTemporaryHitPoints: "warlockLevel + charismaModifier",
                            allyTemporaryHitPoints: "Math.floor(warlockLevel / 2) + charismaModifier",
                            maximumAllies: 5
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Searing Vengeance",
                            description: "When you or an ally within 60 feet is about to attempt a death save, restore half that creature's maximum HP and allow it to remove Prone. Selected creatures within 30 feet of the healed creature suffer 2d8 plus your Charisma modifier in Radiant damage and become Blinded through the current turn.",
                            healing: "Math.floor(targetMaxHitPoints / 2)",
                            damageDice: "2d8",
                            damageBonus: "charismaModifier",
                            damageType: "Radiant",
                            range: 60,
                            radius: 30,
                            uses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Fiend Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Burning Hands",
                        "Command",
                        "Scorching Ray",
                        "Suggestion"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Fireball", "Stinking Cloud"]
                },
                {
                    levelRequired: 7,
                    spells: ["Fire Shield", "Wall of Fire"]
                },
                {
                    levelRequired: 9,
                    spells: ["Geas", "Insect Plague"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Dark One's Blessing",
                            description: "Gain temporary HP whenever you bring an enemy to 0 HP, or another creature brings an enemy within 10 feet of you to 0 HP.",
                            temporaryHitPoints: "Math.max(1, warlockLevel + charismaModifier)"
                        },
                        {
                            skillName: "Fiend Spells",
                            description: "The patron's listed spells are automatically prepared at their respective Warlock levels."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Dark One's Own Luck",
                            description: "Improve an ability check or saving throw by 1d10 after seeing its roll but before its consequences occur. Each roll can benefit only once.",
                            bonusDice: "1d10",
                            uses: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Fiendish Resilience",
                            description: "Following a Short or Long Rest, select a damage type other than Force. Maintain Resistance to it until you choose a replacement.",
                            damageTypeOptions: [
                                "Acid",
                                "Bludgeoning",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Necrotic",
                                "Piercing",
                                "Poison",
                                "Psychic",
                                "Radiant",
                                "Slashing",
                                "Thunder"
                            ],
                            selections: 1
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Hurl Through Hell",
                            description: "After a successful attack, force a Charisma save. Failure banishes the target temporarily and Incapacitates it through the end of your following turn, when it returns. Non-Fiend targets also suffer 8d10 Psychic damage. Recharge with a Long Rest or Pact Magic slot.",
                            savingThrow: "CHA",
                            damageDice: "8d10",
                            damageType: "Psychic",
                            uses: 1,
                            usesPerTurn: 1,
                            recovery: ["Long Rest", "Pact Magic Slot"]
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Great Old One Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Detect Thoughts",
                        "Dissonant Whispers",
                        "Phantasmal Force",
                        "Tasha's Hideous Laughter"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Clairvoyance", "Hunger of Hadar"]
                },
                {
                    levelRequired: 7,
                    spells: ["Confusion", "Summon Aberration"]
                },
                {
                    levelRequired: 9,
                    spells: ["Modify Memory", "Telekinesis"]
                },
                {
                    levelRequired: 10,
                    spells: ["Hex"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Awakened Mind",
                            description: "Use a Bonus Action to establish two-way telepathy with a visible creature within 30 feet. Communicate through mutually understood languages over a distance measured in miles equal to your Charisma modifier, minimum one. The bond lasts a number of minutes matching your Warlock level or until replaced.",
                            activationType: "Bonus Action",
                            initialRange: 30,
                            communicationRangeMiles: "Math.max(1, charismaModifier)",
                            durationMinutes: "warlockLevel"
                        },
                        {
                            skillName: "Great Old One Spells",
                            description: "Gain the listed additional spells as permanent preparations."
                        },
                        {
                            skillName: "Psychic Spells",
                            description: "Convert Warlock spell damage to Psychic when desired. Warlock Enchantment and Illusion spells may omit their verbal and somatic components."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Clairvoyant Combatant",
                            description: "When establishing Awakened Mind, require a Wisdom save from the linked creature. Failure grants you Advantage on attacks against it and imposes Disadvantage on its attacks against you while the link persists.",
                            savingThrow: "WIS",
                            uses: 1,
                            recovery: [
                                "Short Rest",
                                "Long Rest",
                                "Pact Magic Slot"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Eldritch Hex",
                            description: "Hex becomes permanently prepared. Your chosen ability is affected by Disadvantage on saving throws as well as the spell's normal effect on ability checks.",
                            spellsGranted: ["Hex"]
                        },
                        {
                            skillName: "Thought Shield",
                            description: "Prevent unwanted mind-reading, gain Psychic resistance, and reflect Psychic damage back to its source in an amount matching what you actually received.",
                            resistances: ["Psychic"]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Create Thrall",
                            description: "When using Summon Aberration, optionally replace its Concentration requirement with a one-minute duration and grant the summon temporary HP equal to your class level plus Charisma modifier. Its first hit each turn against a creature affected by your Hex also receives the spell's bonus damage as Psychic damage.",
                            spellsAffected: ["Summon Aberration", "Hex"],
                            temporaryHitPoints: "warlockLevel + charismaModifier",
                            alternateDurationMinutes: 1,
                            concentrationRequired: false
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Undead Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Ravenloft: The Horrors Within",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: [
                        "Bane",
                        "Blindness/Deafness",
                        "Phantasmal Force",
                        "Ray of Sickness"
                    ]
                },
                {
                    levelRequired: 5,
                    spells: ["Speak with Dead", "Summon Undead"]
                },
                {
                    levelRequired: 7,
                    spells: ["Greater Invisibility", "Phantasmal Killer"]
                },
                {
                    levelRequired: 9,
                    spells: ["Antilife Shell", "Cloudkill"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Form of Dread",
                            description: "Assume an undead transformation through a Bonus Action. It persists for one minute unless you become Incapacitated or dismiss it. Gain temporary HP, fear immunity, and a frightening attack effect.",
                            activationType: "Bonus Action",
                            durationMinutes: 1,
                            uses: "Math.max(1, charismaModifier)",
                            recovery: "Long Rest",
                            effects: [
                                {
                                    skillName: "Facsimile of Life",
                                    description: "Gain temporary HP when the transformation begins.",
                                    temporaryHitPoints: "1d10 + warlockLevel"
                                },
                                {
                                    skillName: "Fearless Form",
                                    description: "Remove an existing Frightened condition and prevent it from affecting you during the transformation.",
                                    immunities: ["Frightened"]
                                },
                                {
                                    skillName: "Frightful Avatar",
                                    description: "One successful attack each turn can require a Wisdom save. Failure frightens the target through the end of your next turn.",
                                    savingThrow: "WIS",
                                    usesPerTurn: 1
                                }
                            ]
                        },
                        {
                            skillName: "Undead Spells",
                            description: "The patron's additional spells are permanently prepared when their associated levels are reached."
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Grave Touched",
                            description: "Your connection with undeath improves your offensive magic and removes several biological limitations.",
                            effects: [
                                {
                                    skillName: "Arcane Necrosis",
                                    description: "Necrotic damage from your attacks and Warlock abilities bypasses Necrotic resistance. Once each turn, a damaging spell can be converted to Necrotic damage."
                                },
                                {
                                    skillName: "Dreaded Necrosis",
                                    description: "During Form of Dread, add one damage die to an attack that inflicts Necrotic damage, once each turn."
                                },
                                {
                                    skillName: "Undead Endurance",
                                    description: "Avoid Exhaustion caused by lack of food, water, or air. Sleep is unnecessary, and magical sleep cannot affect you."
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Necrotic Husk",
                            description: "Acquire supernatural protection against Necrotic damage and a means of surviving otherwise disabling wounds.",
                            effects: [
                                {
                                    skillName: "Necrotic Resilience",
                                    description: "Gain Necrotic resistance, upgraded to immunity during Form of Dread."
                                },
                                {
                                    skillName: "Unholy Resuscitation",
                                    description: "When reduced to 0 HP without instant death, selected creatures within 30 feet make Constitution saves against your spell DC. They receive 2d10 plus Charisma modifier in Necrotic damage on failure or half on success. Set your HP to twice your Warlock level and gain one Exhaustion level.",
                                    damageDice: "2d10",
                                    damageBonus: "charismaModifier",
                                    damageType: "Necrotic",
                                    savingThrow: "CON",
                                    radius: 30,
                                    hitPointsRestored: "2 * warlockLevel",
                                    exhaustionGained: 1,
                                    uses: 1,
                                    recovery: ["Short Rest", "Long Rest"]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Superior Dread",
                            description: "Form of Dread gains additional defensive, movement, and spellcasting properties.",
                            effects: [
                                {
                                    skillName: "Dread Resistance",
                                    description: "Gain Resistance to all three physical damage types during the transformation.",
                                    resistances: [
                                        "Bludgeoning",
                                        "Piercing",
                                        "Slashing"
                                    ]
                                },
                                {
                                    skillName: "Ghostly Flight",
                                    description: "Fly and hover at your normal movement speed. Travel through objects and creatures as difficult terrain, suffering 1d10 Force damage if your turn ends inside one."
                                },
                                {
                                    skillName: "Profane Casting",
                                    description: "Warlock Conjuration and Necromancy spells require no components during Form of Dread, except expensive or consumed material components."
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Vestige Patron",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "CHA",

            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            subclassSpellOptions: {
                choose: 1,
                options: [
                    {
                        domainName: "Life",
                        spells: [
                            {
                                levelRequired: 3,
                                spells: [
                                    "Aid",
                                    "Bless",
                                    "Cure Wounds",
                                    "Lesser Restoration"
                                ]
                            },
                            {
                                levelRequired: 5,
                                spells: [
                                    "Mass Healing Word",
                                    "Revivify"
                                ]
                            },
                            {
                                levelRequired: 7,
                                spells: ["Aura of Life", "Death Ward"]
                            },
                            {
                                levelRequired: 9,
                                spells: [
                                    "Greater Restoration",
                                    "Mass Cure Wounds"
                                ]
                            }
                        ]
                    },
                    {
                        domainName: "Light",
                        spells: [
                            {
                                levelRequired: 3,
                                spells: [
                                    "Burning Hands",
                                    "Faerie Fire",
                                    "Scorching Ray",
                                    "See Invisibility"
                                ]
                            },
                            {
                                levelRequired: 5,
                                spells: ["Daylight", "Fireball"]
                            },
                            {
                                levelRequired: 7,
                                spells: ["Arcane Eye", "Wall of Fire"]
                            },
                            {
                                levelRequired: 9,
                                spells: ["Flame Strike", "Scrying"]
                            }
                        ]
                    },
                    {
                        domainName: "Trickery",
                        spells: [
                            {
                                levelRequired: 3,
                                spells: [
                                    "Charm Person",
                                    "Disguise Self",
                                    "Invisibility",
                                    "Pass without Trace"
                                ]
                            },
                            {
                                levelRequired: 5,
                                spells: [
                                    "Hypnotic Pattern",
                                    "Nondetection"
                                ]
                            },
                            {
                                levelRequired: 7,
                                spells: ["Confusion", "Dimension Door"]
                            },
                            {
                                levelRequired: 9,
                                spells: [
                                    "Dominate Person",
                                    "Modify Memory"
                                ]
                            }
                        ]
                    },
                    {
                        domainName: "War",
                        spells: [
                            {
                                levelRequired: 3,
                                spells: [
                                    "Guiding Bolt",
                                    "Magic Weapon",
                                    "Shield of Faith",
                                    "Spiritual Weapon"
                                ]
                            },
                            {
                                levelRequired: 5,
                                spells: [
                                    "Crusader's Mantle",
                                    "Spirit Guardians"
                                ]
                            },
                            {
                                levelRequired: 7,
                                spells: [
                                    "Fire Shield",
                                    "Freedom of Movement"
                                ]
                            },
                            {
                                levelRequired: 9,
                                spells: [
                                    "Hold Monster",
                                    "Steel Wind Strike"
                                ]
                            }
                        ]
                    }
                ]
            },

            companion: {
                companionName: "Vestige Companion",
                size: "Small",
                alignment: "Neutral",
                creatureTypeOptions: ["Celestial", "Fiend", "Undead"],

                armorClass: "13 + charismaModifier",
                hitPoints: "4 + (4 * warlockLevel)",
                hitDice: 6,
                hitDiceQuantity: "warlockLevel",
                initiativeModifier: 2,

                speed: {
                    walk: 5,
                    fly: 30,
                    hover: true
                },

                attributes: {
                    STR: 1,
                    DEX: 14,
                    CON: 10,
                    INT: 15,
                    WIS: 15,
                    CHA: 16
                },

                immunities: [
                    "Charmed",
                    "Frightened",
                    "Prone"
                ],

                senses: {
                    passivePerception: 12
                },

                languages: "Warlock's Known Languages",

                features: [
                    {
                        skillName: "Pact Bond",
                        description: "Include the Warlock's proficiency bonus on the companion's ability checks and saving throws."
                    },
                    {
                        skillName: "Vestige's Strike",
                        description: "Make a melee or ranged attack using the Warlock's spell attack modifier. The damage type depends on the companion's form.",
                        activationType: "Action",
                        meleeRange: 5,
                        rangedRange: 60,
                        attackModifier: "spellAttackModifier",
                        damageFormula: "1d6 + 3 + charismaModifier"
                    }
                ],

                companionTypes: [
                    {
                        creatureType: "Celestial",
                        resistances: ["Radiant"],
                        damageType: "Radiant",
                        features: [
                            {
                                skillName: "Healing Touch",
                                description: "Touch another creature and restore 2d8 plus the Warlock's Charisma modifier in HP. Remove one applicable condition: Blinded, Deafened, or Poisoned.",
                                activationType: "Bonus Action",
                                healing: "2d8 + charismaModifier",
                                uses: 1,
                                recovery: "Long Rest"
                            }
                        ]
                    },
                    {
                        creatureType: "Fiend",
                        resistances: ["Fire"],
                        damageType: "Fire",
                        features: [
                            {
                                skillName: "Fiendish Swap",
                                description: "The companion and Warlock exchange positions by teleportation if separated by no more than 60 feet.",
                                activationType: "Bonus Action",
                                range: 60,
                                uses: 1,
                                recovery: "Long Rest"
                            }
                        ]
                    },
                    {
                        creatureType: "Undead",
                        resistances: ["Necrotic"],
                        damageType: "Necrotic",
                        features: [
                            {
                                skillName: "Cursed Invocation",
                                description: "Curse a creature visible to the Warlock within 30 feet of the companion. For one minute, its attacks against either partner suffer Disadvantage.",
                                activationType: "Bonus Action",
                                range: 30,
                                durationMinutes: 1,
                                uses: 1,
                                recovery: "Long Rest"
                            }
                        ]
                    }
                ]
            },

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Vestige Companion",
                            description: "Manifest a loyal Celestial, Fiend, or Undead companion. It acts on your turn and normally Dodges unless you command a different action using your Bonus Action. You may trade one attack to command Vestige's Strike. It acts independently while you are Incapacitated. Restore a destroyed companion at full HP with a one-minute ceremony, or dismiss and recall it through Magic actions. Its form may be changed at the end of a Long Rest."
                        },
                        {
                            skillName: "Vestige Spells",
                            description: "Select the Life, Light, Trickery, or War Cleric domain. Receive that domain's spells at the corresponding Warlock levels as additional permanent preparations.",
                            domainOptions: [
                                "Life",
                                "Light",
                                "Trickery",
                                "War"
                            ],
                            selections: 1
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Vestige Power",
                            description: "The companion's Divine Power replenishes after either rest type or Magical Cunning. Within 30 feet of your companion, share its damage Resistance.",
                            range: 30,
                            companionPowerRecovery: [
                                "Short Rest",
                                "Long Rest",
                                "Magical Cunning"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Vestige Recovery",
                            description: "When the companion would reach 0 HP, react and expend a Pact Magic slot to restore its full HP instead. Teleport it to an available visible location within 30 feet of its position.",
                            activationType: "Reaction",
                            spellSlotRequired: true,
                            teleportRange: 30,
                            uses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Semblance of Life",
                            description: "Use a Magic action to transform your companion within 90 feet into its corresponding summoned spirit for up to one hour. Use the spirit statistics at half your Warlock level, rounded down and capped at spell level nine. The companion keeps its HP, Hit Dice, personality, and Divine Power. Grant it temporary HP equal to the spirit form's normal HP. Losing all these temporary HP ends the transformation early.",
                            activationType: "Magic Action",
                            range: 90,
                            durationMinutes: 60,
                            effectiveSpellLevel: "Math.min(9, Math.floor(warlockLevel / 2))",
                            uses: 1,
                            recovery: "Long Rest",
                            transformationOptions: [
                                {
                                    creatureType: "Celestial",
                                    transformation: "Celestial Spirit",
                                    referenceSpell: "Summon Celestial"
                                },
                                {
                                    creatureType: "Fiend",
                                    transformation: "Fiendish Spirit",
                                    referenceSpell: "Summon Fiend"
                                },
                                {
                                    creatureType: "Undead",
                                    transformation: "Undead Spirit",
                                    referenceSpell: "Summon Undead"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
} , {
    className: "Wizard",
    classOrigin: "Official",
    hitDice: 6,
    primaryAttributes: ["INT"],
    spellAttribute: "INT",

    source: {
        book: "Player's Handbook",
        publicationYear: 2024,
        ruleset: "D&D 5e 2024",
        publisher: "Wizards of the Coast"
    },

    hitPoints: {
        firstLevel: 6,
        higherLevels: 4,
        abilityModifier: "CON"
    },

    proficiencies: {
        savingThrows: ["INT", "WIS"],
        armor: [],
        weapons: ["Simple Weapons"],
        tools: [],
        skills: {
            choose: 2,
            options: [
                "Arcana",
                "History",
                "Insight",
                "Investigation",
                "Medicine",
                "Nature",
                "Religion"
            ]
        }
    },

    equipment: {
        options: [
            {
                optionId: "A",
                items: [
                    { itemName: "Dagger", quantity: 2 },
                    { itemName: "Arcane Focus (Quarterstaff)", quantity: 1 },
                    { itemName: "Robe", quantity: 1 },
                    { itemName: "Spellbook", quantity: 1 },
                    { itemName: "Scholar's Pack", quantity: 1 }
                ],
                goldGP: 5
            },
            {
                optionId: "B",
                items: [],
                goldGP: 55
            }
        ]
    },

    multiclassing: {
        prerequisites: {
            INT: 13
        },
        proficienciesGained: {
            armor: [],
            weapons: [],
            tools: [],
            skills: []
        },
        spellcastingContribution: 1,
        pactMagic: false,
        description: "Every Wizard level contributes one full level toward standard multiclass spell slot progression. Wizard spell preparation and spellbook acquisition are determined separately using Wizard class level."
    },

    spellcasting: {
        castingType: "Full Caster",
        spellAttribute: "INT",
        spellSaveDC: "8 + proficiencyBonus + intelligenceModifier",
        spellAttackModifier: "proficiencyBonus + intelligenceModifier",
        spellcastingFocus: ["Arcane Focus", "Spellbook"],
        ritualCasting: true,
        ritualPreparationRequired: false,
        preparedSpells: true,
        maximumSpellLevel: 9,
        initialCantrips: 3,
        initialPreparedSpells: 4,
        initialSpellbookSpells: 6,
        cantripReplacement: 1,
        cantripReplacementRecovery: "Long Rest",
        spellPreparationRecovery: "Long Rest",
        shortRestSpellReplacementLevel: 5,
        subclassSpellsCountAgainstPreparedSpells: false,
        spellbookRequiredForPreparation: true
    },

    spellbook: {
        itemName: "Spellbook",
        size: "Tiny",
        weight: 3,
        weightUnit: "lb",
        pages: 100,

        initialSpells: 6,
        initialSpellLevel: 1,
        spellsAddedPerLevel: 2,

        readableBy: [
            "Owner",
            "Creature Casting Identify"
        ],

        spellcastingFocus: true,

        recommendedStartingSpells: [
            "Detect Magic",
            "Feather Fall",
            "Mage Armor",
            "Magic Missile",
            "Sleep",
            "Thunderwave"
        ],

        recommendedStartingCantrips: [
            "Light",
            "Mage Hand",
            "Ray of Frost"
        ],

        transcription: {
            costPerSpellLevelGP: 50,
            hoursPerSpellLevel: 2,
            requiresEligibleSpellLevel: true,
            requiresWizardSpell: true,
            description: "Record a discovered Wizard spell in your spellbook if your Wizard level permits you to prepare spells of that level."
        },

        backupTranscription: {
            costPerSpellLevelGP: 10,
            hoursPerSpellLevel: 1,
            description: "Creating another copy of a spell you have already recorded requires less time and money than learning a newly discovered spell."
        },

        lostSpellbook: {
            replacementAllowed: true,
            description: "Reconstruct a missing spellbook from your currently prepared Wizard spells using the backup transcription process. Other lost entries must be rediscovered."
        }
    },

    spellSlots: {
        castingType: "Full Caster",
        recovery: ["Long Rest"],
        slotLevels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        levels: [
            { levelRequired: 1, slots: [2,0,0,0,0,0,0,0,0] },
            { levelRequired: 2, slots: [3,0,0,0,0,0,0,0,0] },
            { levelRequired: 3, slots: [4,2,0,0,0,0,0,0,0] },
            { levelRequired: 4, slots: [4,3,0,0,0,0,0,0,0] },
            { levelRequired: 5, slots: [4,3,2,0,0,0,0,0,0] },
            { levelRequired: 6, slots: [4,3,3,0,0,0,0,0,0] },
            { levelRequired: 7, slots: [4,3,3,1,0,0,0,0,0] },
            { levelRequired: 8, slots: [4,3,3,2,0,0,0,0,0] },
            { levelRequired: 9, slots: [4,3,3,3,1,0,0,0,0] },
            { levelRequired: 10, slots: [4,3,3,3,2,0,0,0,0] },
            { levelRequired: 11, slots: [4,3,3,3,2,1,0,0,0] },
            { levelRequired: 12, slots: [4,3,3,3,2,1,0,0,0] },
            { levelRequired: 13, slots: [4,3,3,3,2,1,1,0,0] },
            { levelRequired: 14, slots: [4,3,3,3,2,1,1,0,0] },
            { levelRequired: 15, slots: [4,3,3,3,2,1,1,1,0] },
            { levelRequired: 16, slots: [4,3,3,3,2,1,1,1,0] },
            { levelRequired: 17, slots: [4,3,3,3,2,1,1,1,1] },
            { levelRequired: 18, slots: [4,3,3,3,3,1,1,1,1] },
            { levelRequired: 19, slots: [4,3,3,3,3,2,1,1,1] },
            { levelRequired: 20, slots: [4,3,3,3,3,2,2,1,1] }
        ]
    },

    progression: [
        { level: 1, proficiencyBonus: 2, cantripsKnown: 3, preparedSpells: 4, baseSpellbookSpells: 6, maximumSpellLevel: 1, arcaneRecovery: 1 },
        { level: 2, proficiencyBonus: 2, cantripsKnown: 3, preparedSpells: 5, baseSpellbookSpells: 8, maximumSpellLevel: 1, arcaneRecovery: 1 },
        { level: 3, proficiencyBonus: 2, cantripsKnown: 3, preparedSpells: 6, baseSpellbookSpells: 10, maximumSpellLevel: 2, arcaneRecovery: 2 },
        { level: 4, proficiencyBonus: 2, cantripsKnown: 4, preparedSpells: 7, baseSpellbookSpells: 12, maximumSpellLevel: 2, arcaneRecovery: 2 },
        { level: 5, proficiencyBonus: 3, cantripsKnown: 4, preparedSpells: 9, baseSpellbookSpells: 14, maximumSpellLevel: 3, arcaneRecovery: 3 },
        { level: 6, proficiencyBonus: 3, cantripsKnown: 4, preparedSpells: 10, baseSpellbookSpells: 16, maximumSpellLevel: 3, arcaneRecovery: 3 },
        { level: 7, proficiencyBonus: 3, cantripsKnown: 4, preparedSpells: 11, baseSpellbookSpells: 18, maximumSpellLevel: 4, arcaneRecovery: 4 },
        { level: 8, proficiencyBonus: 3, cantripsKnown: 4, preparedSpells: 12, baseSpellbookSpells: 20, maximumSpellLevel: 4, arcaneRecovery: 4 },
        { level: 9, proficiencyBonus: 4, cantripsKnown: 4, preparedSpells: 14, baseSpellbookSpells: 22, maximumSpellLevel: 5, arcaneRecovery: 5 },
        { level: 10, proficiencyBonus: 4, cantripsKnown: 5, preparedSpells: 15, baseSpellbookSpells: 24, maximumSpellLevel: 5, arcaneRecovery: 5 },
        { level: 11, proficiencyBonus: 4, cantripsKnown: 5, preparedSpells: 16, baseSpellbookSpells: 26, maximumSpellLevel: 6, arcaneRecovery: 6 },
        { level: 12, proficiencyBonus: 4, cantripsKnown: 5, preparedSpells: 16, baseSpellbookSpells: 28, maximumSpellLevel: 6, arcaneRecovery: 6 },
        { level: 13, proficiencyBonus: 5, cantripsKnown: 5, preparedSpells: 17, baseSpellbookSpells: 30, maximumSpellLevel: 7, arcaneRecovery: 7 },
        { level: 14, proficiencyBonus: 5, cantripsKnown: 5, preparedSpells: 18, baseSpellbookSpells: 32, maximumSpellLevel: 7, arcaneRecovery: 7 },
        { level: 15, proficiencyBonus: 5, cantripsKnown: 5, preparedSpells: 19, baseSpellbookSpells: 34, maximumSpellLevel: 8, arcaneRecovery: 8 },
        { level: 16, proficiencyBonus: 5, cantripsKnown: 5, preparedSpells: 21, baseSpellbookSpells: 36, maximumSpellLevel: 8, arcaneRecovery: 8 },
        { level: 17, proficiencyBonus: 6, cantripsKnown: 5, preparedSpells: 22, baseSpellbookSpells: 38, maximumSpellLevel: 9, arcaneRecovery: 9 },
        { level: 18, proficiencyBonus: 6, cantripsKnown: 5, preparedSpells: 23, baseSpellbookSpells: 40, maximumSpellLevel: 9, arcaneRecovery: 9 },
        { level: 19, proficiencyBonus: 6, cantripsKnown: 5, preparedSpells: 24, baseSpellbookSpells: 42, maximumSpellLevel: 9, arcaneRecovery: 10 },
        { level: 20, proficiencyBonus: 6, cantripsKnown: 5, preparedSpells: 25, baseSpellbookSpells: 44, maximumSpellLevel: 9, arcaneRecovery: 10 }
    ],

    features: [
        {
            levelRequired: 1,
            skills: [
                {
                    skillName: "Spellcasting",
                    description: "Learn Intelligence-based arcane magic. Begin with three cantrips, six first-level spellbook entries, and four prepared leveled spells. Add two eligible Wizard spells to your book at each subsequent Wizard level. Revise prepared spells and optionally replace one cantrip following a Long Rest."
                },
                {
                    skillName: "Ritual Adept",
                    description: "Perform ritual-tagged spells directly from your spellbook without preparing them or spending spell slots. You must read the ritual from your book."
                },
                {
                    skillName: "Arcane Recovery",
                    description: "After completing a Short Rest, recover expended spell slots with a combined spell level no greater than half your Wizard level, rounded upward. Individual recovered slots cannot exceed fifth level.",
                    uses: 1,
                    activation: "Short Rest",
                    recovery: "Long Rest",
                    maximumRecoveredSlotLevel: 5,
                    recoveryFormula: "Math.ceil(wizardLevel / 2)"
                }
            ]
        },
        {
            levelRequired: 2,
            skills: [
                {
                    skillName: "Scholar",
                    description: "Select an eligible skill in which you are already proficient and gain Expertise, doubling your proficiency bonus for checks using that skill.",
                    selections: 1,
                    requiresProficiency: true,
                    skillOptions: [
                        "Arcana",
                        "History",
                        "Investigation",
                        "Medicine",
                        "Nature",
                        "Religion"
                    ]
                }
            ]
        },
        {
            levelRequired: 3,
            skills: [
                {
                    skillName: "Wizard Subclass",
                    description: "Select an arcane specialization that provides additional abilities at Wizard levels 3, 6, 10, and 14."
                }
            ]
        },
        {
            levelRequired: 4,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Acquire the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 5,
            skills: [
                {
                    skillName: "Memorize Spell",
                    description: "Following a Short Rest, replace one prepared leveled Wizard spell with another eligible spell recorded in your spellbook.",
                    spellsReplaced: 1,
                    activation: "Short Rest"
                }
            ]
        },
        {
            levelRequired: 6,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Acquire the sixth-level abilities of your selected Wizard subclass."
                }
            ]
        },
        {
            levelRequired: 7,
            skills: []
        },
        {
            levelRequired: 8,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Acquire the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 9,
            skills: []
        },
        {
            levelRequired: 10,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Acquire the tenth-level abilities of your selected Wizard subclass."
                }
            ]
        },
        {
            levelRequired: 11,
            skills: []
        },
        {
            levelRequired: 12,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Acquire the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 13,
            skills: []
        },
        {
            levelRequired: 14,
            skills: [
                {
                    skillName: "Subclass Feature",
                    description: "Acquire the fourteenth-level abilities of your selected Wizard subclass."
                }
            ]
        },
        {
            levelRequired: 15,
            skills: []
        },
        {
            levelRequired: 16,
            skills: [
                {
                    skillName: "Ability Score Improvement",
                    description: "Acquire the Ability Score Improvement feat or another eligible feat."
                }
            ]
        },
        {
            levelRequired: 17,
            skills: []
        },
        {
            levelRequired: 18,
            skills: [
                {
                    skillName: "Spell Mastery",
                    description: "Select one first-level and one second-level spell recorded in your spellbook, each with an action casting time. These become permanent preparations and may be cast at their base levels without consuming slots. Upcasting requires a slot. A Long Rest allows you to exchange one mastered spell for another eligible spell of equal level.",
                    spellSelections: [
                        { spellLevel: 1, quantity: 1 },
                        { spellLevel: 2, quantity: 1 }
                    ],
                    requiredCastingTime: "Action",
                    unlimitedUses: true,
                    spellsReplacedPerLongRest: 1
                }
            ]
        },
        {
            levelRequired: 19,
            skills: [
                {
                    skillName: "Epic Boon",
                    description: "Acquire an eligible Epic Boon feat or another qualifying feat.",
                    recommendedFeat: "Boon of Spell Recall"
                }
            ]
        },
        {
            levelRequired: 20,
            skills: [
                {
                    skillName: "Signature Spells",
                    description: "Designate two third-level spellbook entries as permanent preparations. Each can be cast once at its base level without a slot, independently refreshing after a Short or Long Rest. Higher-level castings still require spell slots.",
                    spellLevel: 3,
                    spellsSelected: 2,
                    usesPerSpell: 1,
                    recovery: ["Short Rest", "Long Rest"]
                }
            ]
        }
    ],

    subClasses: [
        {
            subClassName: "Abjurer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Abjuration",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 10,
                    spells: ["Counterspell", "Dispel Magic"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Abjuration Savant",
                            description: "Record two eligible first- or second-level Abjuration spells for free. Each time your Wizard progression unlocks a higher spell-slot level, record another eligible Abjuration spell without transcription costs.",
                            spellSchool: "Abjuration",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Arcane Ward",
                            description: "When spending a slot on an Abjuration spell, optionally establish a protective ward with its own HP pool. It absorbs damage directed at you after applying your relevant resistances or vulnerabilities. Excess damage reaches you. The depleted ward persists and can be restored through slotted Abjuration spells or by spending a spell slot as a Bonus Action.",
                            wardMaximumHitPoints: "(2 * wizardLevel) + intelligenceModifier",
                            wardHealingFormula: "2 * spellSlotLevel",
                            duration: "Until Long Rest",
                            creationUses: 1,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Projected Ward",
                            description: "React when a visible creature within 30 feet receives damage, redirecting the damage into your Arcane Ward after applying that creature's relevant resistances and vulnerabilities. Damage exceeding the ward's remaining HP reaches the original target.",
                            activationType: "Reaction",
                            range: 30
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Spell Breaker",
                            description: "Counterspell and Dispel Magic become automatically prepared. Dispel Magic can be cast using a Bonus Action, and its ability check gains your proficiency bonus. A slot used on either spell is preserved if the spell fails to prevent or end another spell.",
                            spellsGranted: [
                                "Counterspell",
                                "Dispel Magic"
                            ],
                            dispelMagicCastingTime: "Bonus Action"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Spell Resistance",
                            description: "Gain Advantage on saves against spells and Resistance against damage originating from spells."
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Bladesinger",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: null,

            source: {
                book: "Forgotten Realms: Heroes of Faerûn",
                publicationYear: 2025,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Bladesong",
                            description: "Activate a magical fighting stance through a Bonus Action while unarmored and without a shield. It ends after one minute, upon Incapacitation, equipping armor or a shield, attacking with a two-handed grip, or voluntary dismissal. Uses refresh fully after a Long Rest, and Arcane Recovery restores one use.",
                            activationType: "Bonus Action",
                            durationMinutes: 1,
                            uses: "Math.max(1, intelligenceModifier)",
                            recovery: "Long Rest",
                            recoveryFromArcaneRecovery: 1,
                            effects: [
                                {
                                    skillName: "Agility",
                                    description: "Increase AC and movement speed, and gain Advantage on Acrobatics checks.",
                                    armorClassBonus: "Math.max(1, intelligenceModifier)",
                                    speedBonus: 10,
                                    advantageOnSkills: ["Acrobatics"]
                                },
                                {
                                    skillName: "Bladework",
                                    description: "Use Intelligence in place of Strength or Dexterity on attack and damage rolls with weapons in which you are proficient.",
                                    attackAttribute: "INT",
                                    damageAttribute: "INT"
                                },
                                {
                                    skillName: "Focus",
                                    description: "Add your Intelligence modifier to Constitution saves made to preserve Concentration.",
                                    concentrationSaveBonus: "intelligenceModifier"
                                }
                            ]
                        },
                        {
                            skillName: "Training in War and Song",
                            description: "Acquire proficiency with martial melee weapons that lack Heavy and Two-Handed properties. Proficient melee weapons can function as spellcasting foci. Select one additional skill proficiency.",
                            weaponProficiencies: {
                                category: "Martial Melee Weapons",
                                excludedProperties: [
                                    "Heavy",
                                    "Two-Handed"
                                ]
                            },
                            weaponSpellcastingFocus: true,
                            skillProficiencies: {
                                choose: 1,
                                options: [
                                    "Acrobatics",
                                    "Athletics",
                                    "Performance",
                                    "Persuasion"
                                ]
                            }
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Extra Attack",
                            description: "Your Attack action on your turn provides two attacks. One attack may be replaced with a Wizard cantrip normally cast using an action.",
                            attacksPerAction: 2,
                            cantripReplacementAllowed: true,
                            maximumCantripReplacements: 1
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Song of Defense",
                            description: "While Bladesong is active, react to incoming damage by expending a spell slot to reduce the damage by five times that slot's level.",
                            activationType: "Reaction",
                            requiresBladesong: true,
                            damageReduction: "5 * spellSlotLevel"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Song of Victory",
                            description: "Immediately following a spell with an action casting time, you may perform a weapon attack using your Bonus Action.",
                            activationType: "Bonus Action",
                            attacksGranted: 1
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Conjurer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Conjuration",

            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Conjuration Savant",
                            description: "Add two eligible Conjuration spells of first or second level to your spellbook for free. Gain one additional eligible Conjuration spell whenever a new Wizard spell-slot level becomes available.",
                            spellSchool: "Conjuration",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Benign Transposition",
                            description: "Teleport to an available visible location within 30 feet using a Bonus Action. Alternatively, exchange positions with a willing creature of Medium size or smaller within range.",
                            activationType: "Bonus Action",
                            range: 30,
                            maximumSwapTargetSize: "Medium",
                            uses: "Math.max(1, intelligenceModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Distant Transposition",
                            description: "Double Benign Transposition's maximum range. Spending a third-level or higher spell slot restores one use without requiring an action.",
                            upgradedRange: 60,
                            minimumRecoverySlotLevel: 3
                        },
                        {
                            skillName: "Durable Summons",
                            description: "Creatures summoned or created through slotted Conjuration spells receive temporary HP equal to twice your Wizard level. While those temporary HP remain, the creature resists most damage types.",
                            temporaryHitPoints: "2 * wizardLevel",
                            resistances: [
                                "Acid",
                                "Bludgeoning",
                                "Cold",
                                "Fire",
                                "Lightning",
                                "Piercing",
                                "Poison",
                                "Slashing",
                                "Thunder"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Focused Conjuration",
                            description: "Damage no longer interrupts your Concentration on Conjuration spells. Other circumstances that normally end Concentration remain applicable.",
                            spellSchool: "Conjuration"
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Splintered Summons",
                            description: "Modify a qualifying slotted Conjuration spell containing a summoned spirit stat block to create two matching spirits in separate available locations. Both spirits have their maximum and current HP halved. Ending Concentration dismisses both. Recharge after a Long Rest or by spending a fifth-level or higher spell slot.",
                            summonedCreatures: 2,
                            hitPointMultiplier: 0.5,
                            minimumRecoverySlotLevel: 5,
                            uses: 1,
                            recovery: [
                                "Long Rest",
                                "Level 5+ Spell Slot"
                            ]
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Diviner",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Divination",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Divination Savant",
                            description: "Add two eligible first- or second-level Divination spells to your book without paying transcription costs. Gain another eligible Divination spell whenever you unlock a higher Wizard spell-slot level.",
                            spellSchool: "Divination",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Portent",
                            description: "Roll and record two d20 results following a Long Rest. Before a D20 Test made by you or a visible creature, substitute one stored result for the upcoming roll. Each result is consumed when selected. Only one replacement can occur each turn, and unused results expire at your next Long Rest.",
                            diceType: "d20",
                            diceQuantity: 2,
                            usesPerTurn: 1,
                            recovery: "Long Rest",
                            applicableRolls: [
                                "Attack Roll",
                                "Ability Check",
                                "Saving Throw"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Expert Divination",
                            description: "Casting a Divination spell using a second-level or higher slot restores one expended slot of a lower level. The recovered slot cannot be above fifth level.",
                            minimumExpendedSlotLevel: 2,
                            maximumRecoveredSlotLevel: 5,
                            slotsRecovered: 1
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "The Third Eye",
                            description: "Select an enhanced sensory ability through a Bonus Action. It remains active until you begin a Short or Long Rest.",
                            activationType: "Bonus Action",
                            selections: 1,
                            uses: 1,
                            recovery: ["Short Rest", "Long Rest"],
                            options: [
                                {
                                    skillName: "Darkvision",
                                    description: "Gain 120-foot Darkvision.",
                                    senses: {
                                        darkvision: 120
                                    }
                                },
                                {
                                    skillName: "Greater Comprehension",
                                    description: "Read written text in any language."
                                },
                                {
                                    skillName: "See Invisibility",
                                    description: "Cast See Invisibility without consuming spell slots while this benefit is selected.",
                                    spellsGranted: [
                                        "See Invisibility"
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Greater Portent",
                            description: "Your daily pool of Portent results increases from two to three d20 rolls.",
                            diceType: "d20",
                            diceQuantity: 3
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Enchanter",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Enchantment",

            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Enchanting Conversationalist",
                            description: "Acquire one social skill proficiency from the available choices. Add your Intelligence modifier, with a minimum bonus of one, to ability checks using that chosen skill.",
                            skillProficiencies: {
                                choose: 1,
                                options: [
                                    "Deception",
                                    "Intimidation",
                                    "Persuasion"
                                ]
                            },
                            skillCheckBonus: "Math.max(1, intelligenceModifier)"
                        },
                        {
                            skillName: "Enchantment Savant",
                            description: "Record two first- or second-level Enchantment spells at no cost. Each newly unlocked Wizard spell-slot level also permits another eligible Enchantment spell to be recorded for free.",
                            spellSchool: "Enchantment",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Hypnotic Presence",
                            description: "Use a Magic action to focus on a visible creature within 10 feet that can see or hear you. It attempts a Wisdom save against your spell DC. Failure causes Charmed, Incapacitated, and Speed 0 for one minute. The effect ends earlier if it suffers damage, moves outside range, or loses both sight and hearing of you.",
                            activationType: "Magic Action",
                            range: 10,
                            savingThrow: "WIS",
                            durationMinutes: 1,
                            conditionsApplied: [
                                "Charmed",
                                "Incapacitated"
                            ],
                            targetSpeed: 0,
                            uses: "Math.max(1, intelligenceModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Split Enchantment",
                            description: "When casting a slotted Enchantment spell whose higher-level version adds targets, optionally increase its effective spell level by one.",
                            effectiveSpellLevelBonus: 1,
                            uses: "Math.max(0, intelligenceModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Instinctive Charm",
                            description: "When a visible attacker within 30 feet hits you, react to require a Wisdom save. On failure, the attack misses you and is redirected using its original roll against another eligible creature within the attack's range, if available. Casting a slotted Enchantment spell or finishing a Long Rest replenishes this ability.",
                            activationType: "Reaction",
                            range: 30,
                            savingThrow: "WIS",
                            uses: 1,
                            recovery: [
                                "Long Rest",
                                "Slotted Enchantment Spell"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Alter Memories",
                            description: "When a slotted Enchantment spell charms a creature, designate one affected creature to remain unaware of your influence. Before the spell ends, you may use one Magic action to require an Intelligence save. Failure erases up to one plus your Intelligence modifier hours of memory, minimum one hour, without exceeding the spell's duration.",
                            activationType: "Magic Action",
                            savingThrow: "INT",
                            memoryErasureHours: "Math.max(1, intelligenceModifier + 1)",
                            usesPerSpell: 1
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Evoker",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Evocation",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Evocation Savant",
                            description: "Receive two eligible first- or second-level Evocation spellbook entries for free. Unlocking a higher spell-slot level provides another eligible Evocation spell without transcription expenses.",
                            spellSchool: "Evocation",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Potent Cantrip",
                            description: "A damaging cantrip still inflicts half its damage when its attack misses or a target passes the relevant saving throw. No secondary effects apply to that target.",
                            damageMultiplierOnMiss: 0.5,
                            damageMultiplierOnSuccessfulSave: 0.5
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Sculpt Spells",
                            description: "Protect selected visible creatures affected by your Evocation spells. Each protected creature automatically passes its save and suffers zero damage when a successful save would ordinarily inflict half damage.",
                            maximumProtectedCreatures: "1 + spellLevel"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Empowered Evocation",
                            description: "Apply your Intelligence modifier as additional damage to one damage roll of each Wizard Evocation spell you cast.",
                            spellSchool: "Evocation",
                            damageBonus: "intelligenceModifier",
                            affectedDamageRolls: 1
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Overchannel",
                            description: "Maximize the damage dealt during the casting turn by a damaging Wizard spell using a first- through fifth-level slot. Your first activation after a Long Rest is safe. The second inflicts 2d12 Necrotic damage per slot level upon you, increasing by another d12 per slot level with each further activation. This backlash bypasses resistance and immunity.",
                            minimumSpellSlotLevel: 1,
                            maximumSpellSlotLevel: 5,
                            safeUses: 1,
                            dangerousUsesAllowed: true,
                            backlashDamageType: "Necrotic",
                            backlashDice: "(usesSinceLongRest * spellSlotLevel)d12",
                            ignoresResistance: true,
                            ignoresImmunity: true,
                            recovery: "Long Rest"
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Illusionist",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Illusion",

            source: {
                book: "Player's Handbook",
                publicationYear: 2024,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 6,
                    spells: [
                        "Summon Beast",
                        "Summon Fey"
                    ]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Illusion Savant",
                            description: "Add two eligible Illusion spells of first or second level to your spellbook at no cost. Receive an additional eligible Illusion spell whenever your Wizard progression opens a new spell-slot level.",
                            spellSchool: "Illusion",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Improved Illusions",
                            description: "Omit verbal components from Illusion spells and extend their range by 60 feet when their original range is at least 10 feet. Learn Minor Illusion outside your normal cantrip limit, or another Wizard cantrip if you already know it. Minor Illusion can produce sound and imagery together and can be performed as a Bonus Action.",
                            spellsGranted: ["Minor Illusion"],
                            bonusCantrips: 1,
                            minimumRangeForIncrease: 10,
                            rangeIncrease: 60,
                            verbalComponentsRequired: false,
                            minorIllusionCastingTime: "Bonus Action"
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Phantasmal Creatures",
                            description: "Permanently prepare Summon Beast and Summon Fey. Either spell can be cast as an Illusion, producing a spectral-looking creature. Each Illusion version has one free casting per Long Rest, but creatures produced through free castings possess half their normal HP.",
                            spellsGranted: [
                                "Summon Beast",
                                "Summon Fey"
                            ],
                            alternateSpellSchool: "Illusion",
                            freeUsesPerSpell: 1,
                            freeCastingHitPointMultiplier: 0.5,
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Illusory Self",
                            description: "After an attack hits you, react to substitute an illusory duplicate, causing the attack to miss. Recover the ability after either rest type or by spending a second-level or higher slot.",
                            activationType: "Reaction",
                            minimumRecoverySlotLevel: 2,
                            uses: 1,
                            recovery: [
                                "Short Rest",
                                "Long Rest",
                                "Level 2+ Spell Slot"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Illusory Reality",
                            description: "While a slotted Illusion spell remains active, use a Bonus Action on your turn to make one nonmagical, inanimate object from that illusion physically real. It persists for one minute and cannot cause damage or impose conditions.",
                            activationType: "Bonus Action",
                            durationMinutes: 1,
                            requiresSpellSlot: true,
                            objectsCreated: 1,
                            canDealDamage: false,
                            canApplyConditions: false
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Necromancer",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Necromancy",

            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 6,
                    spells: ["Animate Dead"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Necromancy Savant",
                            description: "Record two eligible first- or second-level Necromancy spells at no cost. Gain another eligible Necromancy spell whenever a new Wizard spell-slot level unlocks.",
                            spellSchool: "Necromancy",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Necromancy Spellbook",
                            description: "Your research grants special abilities involving Necrotic damage, undead familiars, and restoring undead creatures.",
                            effects: [
                                {
                                    skillName: "Necrotic Resistance",
                                    description: "Acquire Resistance to Necrotic damage.",
                                    resistances: ["Necrotic"]
                                },
                                {
                                    skillName: "Undead Familiar",
                                    description: "Record Find Familiar in your spellbook. Skeleton and Zombie become available forms, and standard forms may optionally become Undead. Exchange one attack during your Attack action for an attack made by your familiar using its Reaction.",
                                    spellbookSpellsGranted: [
                                        "Find Familiar"
                                    ],
                                    additionalFamiliarForms: [
                                        "Skeleton",
                                        "Zombie"
                                    ],
                                    optionalCreatureType: "Undead"
                                },
                                {
                                    skillName: "Undead Vitality",
                                    description: "Casting a slotted Necromancy spell may restore HP to a visible Undead creature within 60 feet.",
                                    range: 60,
                                    healing: "wizardLevel + spellSlotLevel"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Grave Power",
                            description: "Holding your spellbook unlocks additional necromantic abilities.",
                            requiresSpellbookInHand: true,
                            effects: [
                                {
                                    skillName: "Grave Resilience",
                                    description: "Using Arcane Recovery removes one existing level of Exhaustion.",
                                    exhaustionRemoved: 1
                                },
                                {
                                    skillName: "Overwhelming Necrosis",
                                    description: "Necrotic damage delivered by Wizard features and spells bypasses Necrotic resistance.",
                                    ignoresResistance: ["Necrotic"]
                                }
                            ]
                        },
                        {
                            skillName: "Undead Thralls",
                            description: "Animate Dead becomes permanently prepared and gains one free casting per Long Rest. Its effective level can increase by one whenever you begin casting it. Additional undead enhancements apply while you hold your spellbook.",
                            spellsGranted: ["Animate Dead"],
                            effectiveSpellLevelBonus: 1,
                            freeUses: 1,
                            recovery: "Long Rest",
                            effects: [
                                {
                                    skillName: "Undead Fortitude",
                                    description: "Undead produced by your Necromancy spells gain additional current and maximum HP while this feature's book requirement is satisfied at casting.",
                                    requiresSpellbookInHand: true,
                                    bonusHitPoints: "intelligenceModifier + Math.floor(wizardLevel / 2)"
                                },
                                {
                                    skillName: "Withering Strike",
                                    description: "Each successful attack by an Undead under your control within 60 feet deals additional Necrotic damage while you hold your spellbook.",
                                    requiresSpellbookInHand: true,
                                    range: 60,
                                    damageType: "Necrotic",
                                    damageBonus: "Math.max(1, intelligenceModifier)"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Harvest Undead",
                            description: "If incoming damage makes you Bloodied without reducing you to 0 HP, use your Reaction to sacrifice a visible Undead creature you control. Reduce that creature to 0 HP and restore HP to yourself equal to your Wizard level.",
                            activationType: "Reaction",
                            healing: "wizardLevel",
                            requiresControlledUndead: true
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Death's Master",
                            description: "Your held spellbook provides methods of reinforcing or detonating undead creatures.",
                            requiresSpellbookInHand: true,
                            effects: [
                                {
                                    skillName: "Bolster Undead",
                                    description: "Using a Bonus Action, grant temporary HP to any number of Undead within 60 feet that were created or summoned by your Necromancy spells.",
                                    activationType: "Bonus Action",
                                    range: 60,
                                    temporaryHitPoints: "wizardLevel",
                                    uses: 1,
                                    recovery: "Long Rest"
                                },
                                {
                                    skillName: "Extinguish Undead",
                                    description: "When a visible Undead reaches 0 HP, detonate it. Creatures in a 10-foot emanation attempt Dexterity saves. Failure causes Necrotic damage and disables Reactions until the affected creature's next turn begins. Success halves the damage without disabling Reactions. Damage uses half the destroyed creature's unspent Hit Dice, rounded up, converted to d6s with a minimum of one. Detonating an Undead outside your control also requires your Reaction and a fifth-level or higher spell slot.",
                                    radius: 10,
                                    savingThrow: "DEX",
                                    damageType: "Necrotic",
                                    damageDice: "Math.max(1, Math.ceil(targetRemainingHitDice / 2))d6",
                                    uncontrolledUndeadMinimumSlotLevel: 5,
                                    uncontrolledUndeadActivationType: "Reaction"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        {
            subClassName: "Transmuter",
            classOrigin: "Official",
            levelRequired: 3,
            spellAttribute: "INT",
            specializedSchool: "Transmutation",

            source: {
                book: "Arcana Unleashed",
                publicationYear: 2026,
                ruleset: "D&D 5e 2024",
                publisher: "Wizards of the Coast"
            },

            subclassSpells: [
                {
                    levelRequired: 3,
                    spells: ["Alter Self"]
                },
                {
                    levelRequired: 10,
                    spells: ["Polymorph"]
                }
            ],

            features: [
                {
                    levelRequired: 3,
                    skills: [
                        {
                            skillName: "Transmutation Savant",
                            description: "Receive two eligible first- or second-level Transmutation spells without recording expenses. Every newly unlocked Wizard spell-slot level also adds another eligible Transmutation spell for free.",
                            spellSchool: "Transmutation",
                            initialBonusSpells: 2,
                            maximumInitialSpellLevel: 2,
                            bonusSpellsPerNewSlotLevel: 1
                        },
                        {
                            skillName: "Transmuter's Stone",
                            description: "Create a Tiny magical stone following a Long Rest. It functions as a Wizard spellcasting focus and grants its bearer Constitution saving throw proficiency plus one selected benefit. Casting a slotted Transmutation spell allows the selected benefit to change. Creating a replacement ends the previous stone's magic.",
                            itemName: "Transmuter's Stone",
                            itemSize: "Tiny",
                            creation: "Long Rest",
                            spellcastingFocus: true,
                            savingThrowProficienciesGranted: ["CON"],
                            selections: 1,
                            options: [
                                {
                                    skillName: "Darkvision",
                                    levelRequired: 3,
                                    description: "Obtain 60-foot Darkvision, or extend existing Darkvision by 60 feet.",
                                    darkvisionRangeIncrease: 60
                                },
                                {
                                    skillName: "Resistance",
                                    levelRequired: 3,
                                    description: "Select Resistance to one available elemental or energy damage type.",
                                    damageTypeOptions: [
                                        "Acid",
                                        "Cold",
                                        "Fire",
                                        "Lightning",
                                        "Poison",
                                        "Thunder"
                                    ]
                                },
                                {
                                    skillName: "Speed",
                                    levelRequired: 3,
                                    description: "Increase the bearer's movement speed by 10 feet.",
                                    speedBonus: 10
                                },
                                {
                                    skillName: "Mighty Build",
                                    levelRequired: 10,
                                    description: "Gain Advantage on Strength saves and count as one size category larger for carrying capacity."
                                },
                                {
                                    skillName: "Tremorsense",
                                    levelRequired: 10,
                                    description: "Acquire 30-foot Tremorsense.",
                                    senses: {
                                        tremorsense: 30
                                    }
                                }
                            ]
                        },
                        {
                            skillName: "Wondrous Alteration",
                            description: "Alter Self becomes permanently prepared and has one free casting per Long Rest. Each of its transformation modes receives an additional benefit.",
                            spellsGranted: ["Alter Self"],
                            freeUses: 1,
                            recovery: "Long Rest",
                            effects: [
                                {
                                    skillName: "Aquatic Adaptation",
                                    description: "While submerged, you may Dash through a Bonus Action.",
                                    activationType: "Bonus Action"
                                },
                                {
                                    skillName: "Change Appearance",
                                    description: "Gain Advantage on Deception checks while using the appearance-changing transformation."
                                },
                                {
                                    skillName: "Natural Weapons",
                                    description: "The altered natural weapon inflicts 2d6 damage of its associated type. Also gain Advantage on Constitution saves used to preserve Concentration.",
                                    damageDice: "2d6"
                                }
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 6,
                    skills: [
                        {
                            skillName: "Empowered Transmutation",
                            description: "Increase the effective level of a slotted Transmutation spell by one when the spell neither requires an attack roll nor forces a saving throw.",
                            effectiveSpellLevelBonus: 1,
                            uses: "Math.max(1, intelligenceModifier)",
                            recovery: "Long Rest"
                        }
                    ]
                },
                {
                    levelRequired: 10,
                    skills: [
                        {
                            skillName: "Potent Stone",
                            description: "Your Transmuter's Stone can maintain two benefits simultaneously, including the newly unlocked Mighty Build and Tremorsense options. Only Resistance can be selected twice, and each selection must protect against a different damage type. Slotted Transmutation spells allow either or both selections to change.",
                            maximumSelections: 2,
                            repeatableOptions: ["Resistance"]
                        },
                        {
                            skillName: "Shape-Shifter",
                            description: "Polymorph becomes permanently prepared and receives one free casting per Long Rest. Once per Long Rest, a self-targeted casting may preserve additional mental characteristics, proficiencies, communication, class abilities, and feats. This enhanced form may cast Transmutation spells whose material components have neither a listed cost nor a consumption requirement.",
                            spellsGranted: ["Polymorph"],
                            freeUses: 1,
                            enhancedTransformationUses: 1,
                            recovery: "Long Rest",
                            retainedAttributes: [
                                "INT",
                                "WIS",
                                "CHA"
                            ],
                            retainedFeatures: [
                                "Memories",
                                "Communication",
                                "Proficiencies",
                                "Class Features",
                                "Feats"
                            ],
                            allowedSpellSchools: [
                                "Transmutation"
                            ]
                        }
                    ]
                },
                {
                    levelRequired: 14,
                    skills: [
                        {
                            skillName: "Master Transmuter",
                            description: "Consume your carried Transmuter's Stone through a Magic action to produce one major magical effect. The stone normally crumbles afterward, but spending a seventh-level or higher slot during activation preserves it.",
                            activationType: "Magic Action",
                            requiresTransmutersStone: true,
                            consumesTransmutersStone: true,
                            minimumPreservationSlotLevel: 7,
                            options: [
                                {
                                    skillName: "Major Transformation",
                                    description: "Transform one nonmagical object into another of comparable size and mass with no increase in value. The original may occupy at most a 10-foot cube or eight adjacent 5-foot cubes. Transformation requires ten minutes of handling.",
                                    maximumCubeSize: 10,
                                    alternativeFiveFootCubes: 8,
                                    castingTimeMinutes: 10
                                },
                                {
                                    skillName: "Panacea",
                                    description: "Touch a creature to restore half its maximum HP, rounded down. Remove magical disease, curses, cursed-item attunement, Poisoned, and Petrified.",
                                    healing: "Math.floor(targetMaxHitPoints / 2)",
                                    conditionsRemoved: [
                                        "Poisoned",
                                        "Petrified"
                                    ],
                                    endsMagicalContagions: true,
                                    endsCurses: true
                                },
                                {
                                    skillName: "Restore Life",
                                    description: "Cast Raise Dead without spending a spell slot, substituting the stone for the spell's normal material requirements.",
                                    spellsGranted: ["Raise Dead"],
                                    spellSlotRequired: false
                                },
                                {
                                    skillName: "Restore Youth",
                                    description: "Touch a consenting creature to erase its Exhaustion and permanently make it appear 3d10 years younger, without making its appearance younger than early adulthood.",
                                    appearanceAgeReduction: "3d10",
                                    removesAllExhaustion: true,
                                    requiresWillingTarget: true
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
}
];
function renderClassFeatures() {
  classFeaturesDisplay.replaceChildren();

  const selectedClass = classDataSet.find(
    (characterClass) => characterClass.className === classSelect.value,
  );
  if (!selectedClass) return;

  const level = getSelectedLevel();
  const heading = document.createElement("h3");
  heading.textContent = `${selectedClass.className} Features (Level ${level})`;
  classFeaturesDisplay.appendChild(heading);

  const features = getFeaturesAtLevel(selectedClass.features, level);
  appendFeatureList(classFeaturesDisplay, features);
}

function getSubclasses(characterClass) {
  return Array.isArray(characterClass.subClasses)
    ? characterClass.subClasses
    : [];
}

function getSelectedLevel() {
  const level = Number(levelInput.value);
  if (!Number.isInteger(level) || level < 1) return 1;
  return Math.min(level, 20);
}

function getFeaturesAtLevel(featureEntries, level) {
  if (!Array.isArray(featureEntries)) return [];

  return featureEntries.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];

    const entryLevel = entry.levelRequired ?? entry.level;
    if (entryLevel != null && entryLevel > level) return [];

    if (Array.isArray(entry.skills)) return entry.skills;
    if (Array.isArray(entry.features)) return entry.features;
    return [entry];
  });
}

function appendFeatureList(container, features) {
  if (!Array.isArray(features) || features.length === 0) return;

  const list = document.createElement("ul");

  features.forEach((feature) => {
    if (!feature || typeof feature !== "object") return;
    if (
      !feature.name &&
      !feature.skillName &&
      !feature.description &&
      !Array.isArray(feature.features) &&
      !Array.isArray(feature.skills)
    ) return;

    const item = document.createElement("li");
    if (feature.name || feature.skillName) {
      const name = document.createElement("strong");
      name.textContent = feature.name ?? feature.skillName;
      item.appendChild(name);
    }

    if (feature.description) {
      const description = document.createElement("p");
      description.textContent = feature.description;
      item.appendChild(description);
    }

    appendFeatureList(item, feature.features);
    appendFeatureList(item, feature.skills);
    list.appendChild(item);
  });

  if (list.childElementCount > 0) container.appendChild(list);
}



function renderSubclassFeatures() {
  subclassFeaturesDisplay.replaceChildren();

  const selectedClass = classDataSet.find(
    (characterClass) => characterClass.className === classSelect.value,
  );
  const selectedSubclass =
    selectedClass && subclassSelect.value !== ""
      ? getSubclasses(selectedClass)[Number(subclassSelect.value)]
      : null;
  if (!selectedSubclass) return;

  const heading = document.createElement("h3");
  heading.textContent = selectedSubclass.subClassName ?? selectedSubclass.name ?? "Subclass Features";
  subclassFeaturesDisplay.appendChild(heading);

  if (selectedSubclass.description) {
    const description = document.createElement("p");
    description.textContent = selectedSubclass.description;
    subclassFeaturesDisplay.appendChild(description);
  }

  const level = getSelectedLevel();
  const features = getFeaturesAtLevel(selectedSubclass.features, level);
  appendFeatureList(subclassFeaturesDisplay, features);
}

// Create Class options
classDataSet.filter((characterClass) => characterClass.className).forEach((characterClass) => {
  const option = document.createElement("option");

  option.value = characterClass.className;
  option.textContent = characterClass.className;

  classSelect.appendChild(option);
});

// When Class changes
classSelect.addEventListener("change", () => {
  subclassSelect.innerHTML = `<option value="">Select a Subclass</option>`;
  classFeaturesDisplay.replaceChildren();
  subclassFeaturesDisplay.replaceChildren();

  const selectedClass = classDataSet.find(
    (characterClass) => characterClass.className === classSelect.value,
  );

  if (!selectedClass) return;

  getSubclasses(selectedClass).forEach((subclass, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = subclass.subClassName ?? subclass.name ?? "Unnamed Subclass";

    subclassSelect.appendChild(option);
  });

  renderClassFeatures();
});

// When Subclass changes
subclassSelect.addEventListener("change", () => {
  renderSubclassFeatures();
});

levelInput.addEventListener("input", () => {
  renderClassFeatures();
  renderSubclassFeatures();
});

function saveCharacterDetails() {
  const selectedText = (select) =>
    select.value ? select.selectedOptions[0]?.textContent.trim() ?? "" : "";

  window.CharacterSheet.save({
    characterName: document.getElementById("Name").value.trim(),
    alignment: document.getElementById("AlignmentChart").value,
    background: document.getElementById("backgroundinput").value,
    level: levelInput.value,
    className: classSelect.value,
    subclass: selectedText(subclassSelect),
    race: document.getElementById("RaceSelect").value,
    subrace: selectedText(document.getElementById("SubraceSelect")),
  });
}

document.getElementById("Name").addEventListener("input", saveCharacterDetails);
document.getElementById("AlignmentChart").addEventListener("change", saveCharacterDetails);
document.getElementById("backgroundinput").addEventListener("change", saveCharacterDetails);
levelInput.addEventListener("change", saveCharacterDetails);
classSelect.addEventListener("change", saveCharacterDetails);
subclassSelect.addEventListener("change", saveCharacterDetails);
document.getElementById("RaceSelect").addEventListener("change", saveCharacterDetails);
document.getElementById("SubraceSelect").addEventListener("change", saveCharacterDetails);
document.getElementById("nextPage").addEventListener("click", saveCharacterDetails);

function createCharacterSheet() {
  const selectedClass = classDataSet.find(
    (characterClass) => characterClass.className === classSelect.value,
  );
  if (!selectedClass) {
    classSelect.focus();
    return;
  }

  const selectedSubclass =
    subclassSelect.value === ""
      ? null
      : getSubclasses(selectedClass)[Number(subclassSelect.value)];
  const sheet = document.getElementById("character-sheet");
  const name = document.getElementById("Name").value.trim();
  const level = document.getElementById("LVLSelect").value;
  const primaryAttributes = Array.isArray(selectedClass.officialPrimaryAttributes)
    ? selectedClass.officialPrimaryAttributes.join(", ")
    : selectedClass.primaryAttributes;

  sheet.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = name || "Unnamed Character";
  sheet.appendChild(heading);

  const classDetails = document.createElement("p");
  classDetails.textContent = `${selectedClass.className}${level ? ` — Level ${level}` : ""}`;
  sheet.appendChild(classDetails);

  const hitDie = document.createElement("p");
  hitDie.textContent = `Hit Die: d${selectedClass.hitDice}`;
  sheet.appendChild(hitDie);

  if (primaryAttributes) {
    const attributes = document.createElement("p");
    attributes.textContent = `Primary Attributes: ${primaryAttributes}`;
    sheet.appendChild(attributes);
  }

  if (selectedSubclass) {
    const subclassHeading = document.createElement("h3");
    subclassHeading.textContent =
      selectedSubclass.subClassName ?? selectedSubclass.name ?? "Unnamed Subclass";
    sheet.appendChild(subclassHeading);

    const subclassDescription = document.createElement("p");
    subclassDescription.textContent = selectedSubclass.description ?? "";
    sheet.appendChild(subclassDescription);
  }
}
const backGround = [
  {
    name: "Acolyte",
    skills: "Insight (Wis), Religion (Int)",
    equipment: "none",
    additionalGold: "15 gp"
  },
  {
    name: "Anthropologist",
    skills: "Insight (Wis), Religion (Int)",
    equipment: "none",
    additionalGold: "10 gp"
  },
  {
    name: "Archaeologist",
    skills: "History (Int), Survival (Wis)",
    equipment: "Any x1, Choose 1: cartographers tools, navigators tools",
    additionalGold: "25 gp"
  },
  {
    name: "Athlete",
    skills: "Acrobatics (Dex), Athletics (Str)",
    equipment: "Any x1, Vehicles (Land)",
    additionalGold: "10 gp"
  },
  {
    name: "Azorius Functionary",
    skills: "Insight (Wis), Intimidation (Cha)",
    equipment: "Any x2, None",
    additionalGold: "10 gp"
  },
  {
    name: "Black Fist Double Agent",
    skills: "Deception (Cha), Insight (Wis)",
    equipment: "Any x2, Disguise kit, Choose 1: artisans tools x1, gaming set x1",
    additionalGold: "15 gp"
  },
  {
    name: "Boros Legionnaire",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Choose 1: Celestial, Draconic, Goblin, Minotaur; Choose 1: cartographers tools, navigators tools",
    additionalGold: "2 gp"
  },
  {
    name: "Caravan Specialist",
    skills: "Animal Handling (Wis), Survival (Wis)",
    equipment: "Any x1, Vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Celebrity Adventurers Scion",
    skills: "Perception (Wis), Performance (Cha)",
    equipment: "Any x2, Disguise kit",
    additionalGold: "30 gp"
  },
  {
    name: "Charlatan",
    skills: "Deception (Cha), Sleight of Hand (Dex)",
    equipment: "Disguise kit, forgery kit",
    additionalGold: "15 gp"
  },
  {
    name: "City Watch",
    skills: "Athletics (Str), Insight (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Clan Crafter",
    skills: "History (Int), Insight (Wis)",
    equipment: "Any x1, Artisans tools",
    additionalGold: "15 gp"
  },
  {
    name: "Cloistered Scholar",
    skills: "History (Int), Choose 1: Arcana (Int), Nature (Int), Religion (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Cormanthor Refugee",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Artisans tools",
    additionalGold: "5 gp"
  },
  {
    name: "Courtier",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "5 gp"
  },
  {
    name: "Criminal",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Gaming set x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Dimir Operative",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "None",
    additionalGold: "Special"
  },
  {
    name: "Dragon Casualty",
    skills: "Intimidation (Cha), Survival (Wis)",
    equipment: "Special (see page)",
    additionalGold: "5 gp"
  },
  {
    name: "Earthspur Miner",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "None",
    additionalGold: "5 gp"
  },
  {
    name: "Entertainer",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Disguise kit, musical instrument x1",
    additionalGold: "15 gp"
  },
  {
    name: "Faceless",
    skills: "Deception (Cha), Intimidation (Cha)",
    equipment: "Disguise kit",
    additionalGold: "10 gp"
  },
  {
    name: "Faction Agent",
    skills: "Insight (Wis), Choose 1: special (see page)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Failed Merchant",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "Artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Far Traveler",
    skills: "Insight (Wis), Perception (Wis)",
    equipment: "Choose 1: musical instrument x1, gaming set x1",
    additionalGold: "5 gp"
  },
  {
    name: "Feylost",
    skills: "Deception (Cha), Survival (Wis)",
    equipment: "Musical instrument x1",
    additionalGold: "8 gp"
  },
  {
    name: "Fisher",
    skills: "History (Int), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Folk Hero",
    skills: "Animal Handling (Wis), Survival (Wis)",
    equipment: "Artisans tools x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Gambler",
    skills: "Deception (Cha), Insight (Wis)",
    equipment: "Gaming set x1",
    additionalGold: "15 gp"
  },
  {
    name: "Gate Urchin",
    skills: "Deception (Cha), Sleight of Hand (Dex)",
    equipment: "Musical instrument x1, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Gate Warden",
    skills: "Persuasion (Cha), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Giant Foundling",
    skills: "Intimidation (Cha), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Golgari Agent",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Poisoners Kit",
    additionalGold: "10 gp"
  },
  {
    name: "Grinner",
    skills: "Deception (Cha), Performance (Cha)",
    equipment: "Musical instrument x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Gruul Anarch",
    skills: "Animal Handling (Wis), Athletics (Str)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Guild Artisan",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "Artisans tools x1",
    additionalGold: "15 gp"
  },
  {
    name: "Harborfolk",
    skills: "Athletics (Str), Sleight of Hand (Dex)",
    equipment: "Gaming set x1, vehicles (water)",
    additionalGold: "5 gp"
  },
  {
    name: "Haunted One",
    skills: "Choose 2: Arcana (Int), Investigation (Int), Religion (Int), Survival (Wis)",
    equipment: "None",
    additionalGold: "1 sp"
  },
  {
    name: "Hermit",
    skills: "Medicine (Wis), Religion (Int)",
    equipment: "Herbalism kit",
    additionalGold: "5 gp"
  },
  {
    name: "Hillsfar Merchant",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "Vehicles (land), vehicles (water)",
    additionalGold: "25 gp"
  },
  {
    name: "Hillsfar Smuggler",
    skills: "Perception (Wis), Stealth (Dex)",
    equipment: "Forgery kit",
    additionalGold: "5 gp"
  },
  {
    name: "House Agent",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "20 gp"
  },
  {
    name: "Inheritor",
    skills: "Survival (Wis), Choose 1: Arcana (Int), History (Int), Religion (Int)",
    equipment: "Gaming set x1, musical instrument x1",
    additionalGold: "15 gp"
  },
  {
    name: "Initiate",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "15 gp"
  },
  {
    name: "Inquisitor",
    skills: "Investigation (Int), Religion (Int)",
    equipment: "Artisans tools x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Investigator",
    skills: "Choose 2: Insight (Wis), Investigation (Int), Perception (Wis)",
    equipment: "Disguise kit, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Iron Route Bandit",
    skills: "Animal Handling (Wis), Stealth (Dex)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "5 gp"
  },
  {
    name: "Izzet Engineer",
    skills: "Arcana (Int), Investigation (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "5 gp"
  },
  {
    name: "Knight of the Order",
    skills: "Persuasion (Cha)",
    equipment: "Choose 1: gaming set x1, musical instrument",
    additionalGold: "10 gp"
  },
  {
    name: "Knight of Solamnia",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Lorehold Student",
    skills: "History (Int), Religion (Int)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Mage of High Sorcery",
    skills: "Arcana (Int), History (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Marine",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Vehicles (water, land)",
    additionalGold: "10 gp"
  },
  {
    name: "Mercenary Veteran",
    skills: "Athletics (Str), Persuasion (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Mulmaster Aristocrat",
    skills: "Deception (Cha), Performance (Cha)",
    equipment: "Artisans tools x1, musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Noble",
    skills: "History (Int), Persuasion (Cha)",
    equipment: "Gaming set x1",
    additionalGold: "25 gp"
  },
  {
    name: "Orzhov Representative",
    skills: "Intimidation (Cha), Religion (Int)",
    equipment: "None",
    additionalGold: "1 pp"
  },
  {
    name: "Outlander",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Any x1, Musical instrument",
    additionalGold: "10 gp"
  },
  {
    name: "Phlan Insurgent",
    skills: "Stealth (Dex), Survival (Wis)",
    equipment: "Artisans tools x1, vehicles (land)",
    additionalGold: "5 gp"
  },
  {
    name: "Phlan Refugee",
    skills: "Athletics (Str), Insight (Wis)",
    equipment: "Artisans tools",
    additionalGold: "15 gp"
  },
  {
    name: "Plaintiff",
    skills: "Medicine (Wis), Persuasion (Cha)",
    equipment: "Artisans tools",
    additionalGold: "20 gp"
  },
  {
    name: "Planar Philosopher",
    skills: "Arcana (Int), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Prismari Student",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Choose 1: musical instrument x1, artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Quandrix Student",
    skills: "Arcana (Int), Nature (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "15 gp"
  },
  {
    name: "Rakdos Cultist",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Rival Intern",
    skills: "History (Int), Investigation (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Rune Carver",
    skills: "History (Int), Perception (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Sage",
    skills: "Arcana (Int), History (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Sailor",
    skills: "Athletics (Str), Perception (Wis)",
    equipment: "Navigators tools, vehicles (water)",
    additionalGold: "10 gp"
  },
  {
    name: "Secret Identity",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Disguise kit, forgery kit",
    additionalGold: "5 gp"
  },
  {
    name: "Selesnya Initiate",
    skills: "Nature (Int), Persuasion (Cha)",
    equipment: "Choose 1: artisans tools x1, musical instrument x1",
    additionalGold: "5 gp"
  },
  {
    name: "Shade Fanatic",
    skills: "Deception (Cha), Intimidation (Cha)",
    equipment: "Forgery kit",
    additionalGold: "15 gp"
  },
  {
    name: "Shipwright",
    skills: "History (Int), Perception (Wis)",
    equipment: "Carpenters tools, vehicles (water)",
    additionalGold: "10 gp"
  },
  {
    name: "Silverquill",
    skills: "Intimidation (Cha), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Simic Scientist",
    skills: "Arcana (Int), Medicine (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Smuggler",
    skills: "Athletics (Str), Deception (Cha)",
    equipment: "Vehicles (water)",
    additionalGold: "15 gp"
  },
  {
    name: "Soldier",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Stojanow Prisoner",
    skills: "Deception (Cha), Perception (Wis)",
    equipment: "Gaming set x1, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Ticklebelly Nomad",
    skills: "Animal Handling (Wis), Nature (Int)",
    equipment: "Herbalism kit",
    additionalGold: "5 gp"
  },
  {
    name: "Trade Sheriff",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "Thieves tools",
    additionalGold: "17 gp"
  },
  {
    name: "Urban Bounty Hunter",
    skills: "Choose 2: Deception (Cha), Insight (Wis), Persuasion (Cha), Stealth (Dex)",
    equipment: "Choose 2: gaming set x1, musical instrument x1, thieves tools",
    additionalGold: "20 gp"
  },
  {
    name: "Urchin",
    skills: "Sleight of Hand (Dex), Stealth (Dex)",
    equipment: "Disguise kit, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Uthgardt Tribe Member",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Any x1, Choose 1: artisans tools x1, musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Vizier",
    skills: "History (Int), Religion (Int)",
    equipment: "Artisans tools x1, musical instrument x1",
    additionalGold: "25 gp"
  },
  {
    name: "Volstrucker Agent",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Poisoners kit",
    additionalGold: "10 gp"
  },
  {
    name: "Waterdhavian Noble",
    skills: "History (Int), Persuasion (Cha)",
    equipment: "Choose 1: gaming set x1, musical instrument x1",
    additionalGold: "20 gp"
  },
  {
    name: "Witchlight Hand",
    skills: "Performance (Cha), Sleight of Hand (Dex)",
    equipment: "Choose 1: disguise kit, musical instrument x1",
    additionalGold: "8 gp"
  },
  {
    name: "Witherbloom Student",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Any x1, Herbalism kit",
    additionalGold: "15 gp"
  }
];
const backgroundDisplay = document.getElementById("backgroundinput");

backGround.forEach((background) => {
  const option = document.createElement("option");
  option.value = background.name;
  option.textContent = background.name;
  backgroundDisplay.appendChild(option);
});

const savedCharacter = window.CharacterSheet.load();
document.getElementById("Name").value = savedCharacter.characterName ?? "";
document.getElementById("AlignmentChart").value = savedCharacter.alignment ?? "";
backgroundDisplay.value = savedCharacter.background ?? "";
levelInput.value = savedCharacter.level ?? "1";
classSelect.value = savedCharacter.className ?? "";
classSelect.dispatchEvent(new Event("change"));

const savedSubclassOption = Array.from(subclassSelect.options).find(
  (option) => option.textContent.trim() === savedCharacter.subclass,
);
if (savedSubclassOption) {
  subclassSelect.value = savedSubclassOption.value;
  subclassSelect.dispatchEvent(new Event("change"));
}

document.getElementById("RaceSelect").value = savedCharacter.race ?? "";
document.getElementById("SubraceSelect").value = savedCharacter.subrace ?? "";
