window.EUROPE_FLAGS_TIMELINE_DATA = {
  "meta": {
    "title": "Vexilla Europae — Complete European Historical Flag Atlas",
    "minYear": 500,
    "maxYear": 2026,
    "defaultYear": 1914,
    "geojsonSource": "https://cdn.jsdelivr.net/gh/aourednik/historical-basemaps@master/geojson/world_{year}.geojson",
    "totalCountries": 72,
    "totalFlags": 193
  },
  "snapshotYears": [
    500,
    600,
    700,
    800,
    900,
    1000,
    1100,
    1200,
    1300,
    1400,
    1492,
    1500,
    1530,
    1600,
    1648,
    1650,
    1700,
    1715,
    1783,
    1800,
    1815,
    1880,
    1900,
    1914,
    1920,
    1930,
    1938,
    1945,
    1960,
    1994,
    2000,
    2010
  ],
  "bookmarks": [
    {
      "id": "medieval-1200",
      "year": 1200,
      "label": "Medieval / 1200",
      "description": "High Middle Ages: Holy Roman Empire, Capetian France, Plantagenet England, Kievan Rus, Crown of Aragon, Venice."
    },
    {
      "id": "renaissance-1492",
      "year": 1492,
      "label": "1492",
      "description": "Age of Discovery: Castile & Aragon unite, Grand Duchy of Lithuania, Ottoman Balkans, Tudor England."
    },
    {
      "id": "westphalia-1648",
      "year": 1648,
      "label": "Westphalia / 1648",
      "description": "Peace of Westphalia: Bourbon France, Dutch Republic, Polish–Lithuanian Commonwealth, Swedish Empire, Habsburg Monarchy."
    },
    {
      "id": "treaty-1783",
      "year": 1783,
      "label": "1783",
      "description": "Enlightenment Europe: Great Britain, Spanish Empire, Prussian rise, Habsburg Austria, Russian Empire."
    },
    {
      "id": "vienna-1815",
      "year": 1815,
      "label": "Vienna / 1815",
      "description": "Post-Napoleonic Congress of Vienna: Bourbon Restoration, Austrian Empire, UK Union Jack, German Confederation."
    },
    {
      "id": "revolutions-1848",
      "year": 1848,
      "label": "1848 Revolutions",
      "description": "Spring of Nations: German Frankfurt Schwarz-Rot-Gold, Risorgimento Savoy Tricolore, Hungarian & Croatian banners."
    },
    {
      "id": "ww1-1914",
      "year": 1914,
      "label": "WWI / 1914",
      "description": "Clash of Empires: German Empire, Austria-Hungary, Russian Empire, Ottoman Empire, Triple Entente."
    },
    {
      "id": "interwar-1938",
      "year": 1938,
      "label": "Interwar / 1938",
      "description": "Eve of WWII: Interwar Poland, Czechoslovakia, Kingdom of Yugoslavia, Baltic Republics, Soviet Union."
    },
    {
      "id": "coldwar-1960",
      "year": 1960,
      "label": "Cold War / 1960",
      "description": "Iron Curtain: West & East Germany, USSR & Warsaw Pact socialist republics vs Western democracies."
    },
    {
      "id": "postsoviet-1992",
      "year": 1992,
      "label": "Post-Soviet / 1992",
      "description": "Post-Soviet transition: Restored flags of Ukraine, Belarus, Baltics, Croatia, Slovenia, Moldova, Russia."
    },
    {
      "id": "modern-2026",
      "year": 2026,
      "label": "Modern / 2026",
      "description": "Contemporary sovereign states and microstates across 21st-century Europe."
    }
  ],
  "comparisonPresets": [
    {
      "id": "french-evolution",
      "title": "French Regime Evolution",
      "description": "From Capetian Oriflamme and Bourbon Fleurs-de-Lis to Revolutionary Tricolour and Free France.",
      "flagIds": [
        "fra_oriflamme_500",
        "fra_bourbon_1643",
        "fra_tricolour_1794",
        "fra_free_1940"
      ]
    },
    {
      "id": "german-evolution",
      "title": "German Sovereignty Shifts",
      "description": "Holy Roman Reichsadler, 1848 Democratic Gold, Imperial Black-White-Red, and DDR.",
      "flagIds": [
        "deu_hre_500",
        "deu_1848",
        "deu_empire_1867",
        "ddr_1949"
      ]
    },
    {
      "id": "russian-evolution",
      "title": "Muscovy to RSFSR & Federation",
      "description": "Tsar of Muscovy, Peter the Great’s Tricolour, Old RSFSR (1922), and Blue-Stripe RSFSR (1954).",
      "flagIds": [
        "rus_muscovy_500",
        "rus_empire_1693",
        "rus_rsfsr_1918",
        "rus_rsfsr_1954"
      ]
    },
    {
      "id": "baltic-nordic",
      "title": "Nordic & Baltic Crosses",
      "description": "Dannebrog of Denmark, Vasa Sweden, Siniristilippu Finland, and Estonia’s triband.",
      "flagIds": [
        "dnk_dannebrog_500",
        "swe_vasa_500",
        "fin_modern_1918",
        "est_modern_1990"
      ]
    }
  ],
  "countries": [
    {
      "code": "FRA",
      "name": "France",
      "region": "Western",
      "defaultCapital": "Paris",
      "flags": [
        {
          "id": "fra_oriflamme_500",
          "flagFile": "fr_1124.svg",
          "startYear": 500,
          "endYear": 1364,
          "regimeName": "Frankish Kingdom & Capetian France (Oriflamme)",
          "shortName": "Capetian France",
          "governmentType": "Monarchy",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FCD116"
          ],
          "commonsFile": "Oriflamme.svg",
          "svgUrl": "assets/flags/fr_1124.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Oriflamme.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Oriflamme.svg",
          "symbolism": "Crimson silk flame-tongued banner of Saint-Denis.",
          "whyChanged": "Sacred royal battle standard raised by French kings from the early Capetians through the Hundred Years’ War.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_valois_1365",
          "flagFile": "fr_1365.svg",
          "startYear": 1365,
          "endYear": 1642,
          "regimeName": "Kingdom of France (Valois Fleurs-de-Lis)",
          "shortName": "Valois France",
          "governmentType": "Monarchy",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FCD116"
          ],
          "commonsFile": "Royal_flag_of_France.svg",
          "svgUrl": "assets/flags/fr_1365.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/82/Royal_flag_of_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Royal_flag_of_France.svg",
          "symbolism": "Three golden fleurs-de-lis on royal azure.",
          "whyChanged": "Charles V simplified the earlier semé pattern into three fleurs-de-lis (\"France Moderne\").",
          "layout": {
            "type": "solid",
            "colors": [
              "#002395"
            ],
            "ratios": null,
            "bg": "#002395",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_bourbon_1643",
          "flagFile": "fr_1643.svg",
          "startYear": 1643,
          "endYear": 1793,
          "regimeName": "Kingdom of France (Bourbon Royal Standard)",
          "shortName": "Bourbon France",
          "governmentType": "Monarchy",
          "capital": "Paris / Versailles",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#002395",
            "#FCD116"
          ],
          "commonsFile": "Pavillon_royal_de_la_France.svg",
          "svgUrl": "assets/flags/fr_1643.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/92/Pavillon_royal_de_la_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Pavillon_royal_de_la_France.svg",
          "symbolism": "White royal Bourbon banner strewn with golden fleurs-de-lis.",
          "whyChanged": "Under Louis XIV, the white Cornette Blanche represented Bourbon absolutism.",
          "layout": {
            "type": "solid",
            "colors": [
              "#F8FAFC"
            ],
            "ratios": null,
            "bg": "#F8FAFC",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_tricolour_1794",
          "flagFile": "fr_1794.svg",
          "startYear": 1794,
          "endYear": 1814,
          "regimeName": "First French Republic & First French Empire",
          "shortName": "French Empire",
          "governmentType": "Republic / Empire",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FFFFFF",
            "#ED2939"
          ],
          "commonsFile": "Flag_of_France.svg",
          "svgUrl": "assets/flags/fr_1794.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_France.svg",
          "symbolism": "Parisian blue and red flanking royal white.",
          "whyChanged": "The French Revolution adopted the Tricolour, carried across Europe by Napoleon.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002395",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_restoration_1815",
          "flagFile": "fr_1815.svg",
          "startYear": 1815,
          "endYear": 1829,
          "regimeName": "Bourbon Restoration",
          "shortName": "Restored France",
          "governmentType": "Monarchy",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_France_(1814–1830).svg",
          "svgUrl": "assets/flags/fr_1815.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_France_(1814%E2%80%931830).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_France_(1814%E2%80%931830).svg",
          "symbolism": "Plain white Bourbon standard restoring pre-revolutionary monarchy.",
          "whyChanged": "Louis XVIII abolished the revolutionary Tricolour after the Congress of Vienna until 1830.",
          "layout": {
            "type": "solid",
            "colors": [
              "#F8FAFC"
            ],
            "ratios": null,
            "bg": "#F8FAFC",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_tricolour_1830",
          "flagFile": "fr_1830.svg",
          "startYear": 1830,
          "endYear": 1939,
          "regimeName": "July Monarchy, Second Empire & Third Republic",
          "shortName": "France",
          "governmentType": "Monarchy / Republic",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FFFFFF",
            "#ED2939"
          ],
          "commonsFile": "Flag_of_France.svg",
          "svgUrl": "assets/flags/fr_1830.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_France.svg",
          "symbolism": "National blue-white-red vertical tricolour.",
          "whyChanged": "The July Revolution of 1830 permanently reinstated the Tricolour.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002395",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_free_1940",
          "flagFile": "fr_1940.svg",
          "startYear": 1940,
          "endYear": 1944,
          "regimeName": "Free France (Cross of Lorraine)",
          "shortName": "Free France",
          "governmentType": "Resistance",
          "capital": "London / Algiers",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FFFFFF",
            "#ED2939",
            "#C8102E"
          ],
          "commonsFile": "Flag_of_Free_France_(1940-1944).svg",
          "svgUrl": "assets/flags/fr_1940.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Flag_of_Free_France_(1940-1944).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Free_France_(1940-1944).svg",
          "symbolism": "Tricolour charged with the crimson Cross of Lorraine.",
          "whyChanged": "Charles de Gaulle’s Free French Forces adopted Joan of Arc’s Cross of Lorraine against Vichy.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002395",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fra_modern_1945",
          "flagFile": "fr_1945.svg",
          "startYear": 1945,
          "endYear": 2026,
          "regimeName": "Fourth & Fifth French Republic",
          "shortName": "France",
          "governmentType": "Republic",
          "capital": "Paris",
          "aspectRatio": "3:2",
          "colors": [
            "#000091",
            "#FFFFFF",
            "#E1000F"
          ],
          "commonsFile": "Flag_of_France.svg",
          "svgUrl": "assets/flags/fr_1945.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_France.svg",
          "symbolism": "Deep navy blue, white, and red constitutional Tricolour.",
          "whyChanged": "Restored unconditionally upon Liberation in 1944–1945.",
          "layout": {
            "type": "v3",
            "colors": [
              "#000091",
              "#FFFFFF",
              "#E1000F"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "GBR",
      "name": "United Kingdom (England)",
      "region": "Western",
      "defaultCapital": "London",
      "flags": [
        {
          "id": "gbr_england_500",
          "flagFile": "gb_1190.svg",
          "startYear": 500,
          "endYear": 1605,
          "regimeName": "Kingdom of England (Cross of St. George)",
          "shortName": "England",
          "governmentType": "Monarchy",
          "capital": "London",
          "aspectRatio": "5:3",
          "colors": [
            "#FFFFFF",
            "#CE1124"
          ],
          "commonsFile": "Flag_of_England.svg",
          "svgUrl": "assets/flags/gb_1190.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/Flag_of_England.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_England.svg",
          "symbolism": "Red Cross of Saint George on silver-white.",
          "whyChanged": "Adopted by English crusaders under Richard I as England’s national banner.",
          "layout": {
            "type": "cross",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#CE1124",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "gbr_union_1606",
          "flagFile": "gb_1606.svg",
          "startYear": 1606,
          "endYear": 1648,
          "regimeName": "Union of the Crowns (King’s Colours)",
          "shortName": "England & Scotland",
          "governmentType": "Monarchy",
          "capital": "London",
          "aspectRatio": "5:3",
          "colors": [
            "#012169",
            "#FFFFFF",
            "#C8102E"
          ],
          "commonsFile": "Union_flag_1606_(Kings_Colors).svg",
          "svgUrl": "assets/flags/gb_1606.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/Union_flag_1606_(Kings_Colors).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Union_flag_1606_(Kings_Colors).svg",
          "symbolism": "Combines St. George’s Cross over Scotland’s St. Andrew’s Saltire.",
          "whyChanged": "Decreed by James VI and I in 1606 upon uniting the English and Scottish crowns.",
          "layout": {
            "type": "union1606",
            "colors": [
              "#012169",
              "#FFFFFF",
              "#C8102E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "gbr_commonwealth_1649",
          "flagFile": "gb_1649.svg",
          "startYear": 1649,
          "endYear": 1660,
          "regimeName": "Commonwealth of England & Protectorate",
          "shortName": "Commonwealth",
          "governmentType": "Republic",
          "capital": "London",
          "aspectRatio": "5:3",
          "colors": [
            "#FFFFFF",
            "#C8102E",
            "#012169",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_The_Commonwealth.svg",
          "svgUrl": "assets/flags/gb_1649.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_The_Commonwealth.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_The_Commonwealth.svg",
          "symbolism": "Quartered St. George’s Cross and golden Irish Harp.",
          "whyChanged": "Parliament replaced the royal Union Flag after executing Charles I in 1649.",
          "layout": {
            "type": "quarter",
            "colors": [
              "#FFFFFF",
              "#012169",
              "#012169",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "gbr_gb_1661",
          "flagFile": "gb_1707.svg",
          "startYear": 1661,
          "endYear": 1800,
          "regimeName": "Kingdom of Great Britain (1707 Union)",
          "shortName": "Great Britain",
          "governmentType": "Monarchy",
          "capital": "London",
          "aspectRatio": "5:3",
          "colors": [
            "#012169",
            "#FFFFFF",
            "#C8102E"
          ],
          "commonsFile": "Flag_of_Great_Britain_(1707–1800).svg",
          "svgUrl": "assets/flags/gb_1707.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Flag_of_Great_Britain_(1707%E2%80%931800).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Great_Britain_(1707%E2%80%931800).svg",
          "symbolism": "First Union Flag ratified by the 1707 Acts of Union.",
          "whyChanged": "Restored under Charles II and formalized in 1707.",
          "layout": {
            "type": "union1606",
            "colors": [
              "#012169",
              "#FFFFFF",
              "#C8102E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "gbr_uk_1801",
          "flagFile": "gb_1801.svg",
          "startYear": 1801,
          "endYear": 2026,
          "regimeName": "United Kingdom (Union Jack)",
          "shortName": "United Kingdom",
          "governmentType": "Monarchy",
          "capital": "London",
          "aspectRatio": "2:1",
          "colors": [
            "#012169",
            "#FFFFFF",
            "#C8102E"
          ],
          "commonsFile": "Flag_of_the_United_Kingdom.svg",
          "svgUrl": "assets/flags/gb_1801.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Flag_of_the_United_Kingdom.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_Kingdom.svg",
          "symbolism": "St. George, St. Andrew, and St. Patrick’s counterchanged red saltire.",
          "whyChanged": "Added St. Patrick’s cross after the 1800 Act of Union with Ireland.",
          "layout": {
            "type": "union1801",
            "colors": [
              "#012169",
              "#FFFFFF",
              "#C8102E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SCO",
      "name": "Scotland",
      "region": "Western",
      "defaultCapital": "Edinburgh",
      "flags": [
        {
          "id": "sco_saltire_500",
          "flagFile": "sco_832.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Kingdom of Scotland (St. Andrew’s Saltire)",
          "shortName": "Scotland",
          "governmentType": "Monarchy",
          "capital": "Edinburgh",
          "aspectRatio": "5:3",
          "colors": [
            "#005EB8",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Scotland.svg",
          "svgUrl": "assets/flags/sco_832.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/10/Flag_of_Scotland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Scotland.svg",
          "symbolism": "White diagonal Saltire of Saint Andrew on sky-blue.",
          "whyChanged": "One of Europe’s oldest national emblems, carried by Scottish kings since the Middle Ages.",
          "layout": {
            "type": "saltire",
            "colors": [
              "#005EB8"
            ],
            "ratios": null,
            "bg": "#005EB8",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "IRL",
      "name": "Ireland",
      "region": "Western",
      "defaultCapital": "Dublin",
      "flags": [
        {
          "id": "irl_harp_500",
          "flagFile": "ie_1642.svg",
          "startYear": 500,
          "endYear": 1800,
          "regimeName": "Gaelic & Confederate Ireland (Green Harp)",
          "shortName": "Ireland",
          "governmentType": "Monarchy / Clans",
          "capital": "Tara / Dublin",
          "aspectRatio": "3:2",
          "colors": [
            "#007A3D",
            "#FCD116"
          ],
          "commonsFile": "Green_harp_flag_of_Ireland.svg",
          "svgUrl": "assets/flags/ie_1642.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/08/Green_harp_flag_of_Ireland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Green_harp_flag_of_Ireland.svg",
          "symbolism": "Golden Brian Boru harp on emerald green.",
          "whyChanged": "Flown by the Irish Confederacy and United Irishmen as the banner of sovereign Ireland.",
          "layout": {
            "type": "solid",
            "colors": [
              "#007A3D"
            ],
            "ratios": null,
            "bg": "#007A3D",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "irl_patrick_1801",
          "flagFile": "ie_1801.svg",
          "startYear": 1801,
          "endYear": 1921,
          "regimeName": "Ireland within UK (St. Patrick’s Saltire)",
          "shortName": "Ireland (UK)",
          "governmentType": "Union",
          "capital": "Dublin",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#C8102E"
          ],
          "commonsFile": "Saint_Patrick's_Saltire.svg",
          "svgUrl": "assets/flags/ie_1801.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/Saint_Patrick's_Saltire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Saint_Patrick's_Saltire.svg",
          "symbolism": "Crimson saltire on white representing Ireland inside the 1801 Union.",
          "whyChanged": "Incorporated into the Union Jack following the 1800 Act of Union.",
          "layout": {
            "type": "saltire",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#C8102E",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "irl_republic_1922",
          "flagFile": "ie_1922.svg",
          "startYear": 1922,
          "endYear": 2026,
          "regimeName": "Irish Free State & Republic of Ireland",
          "shortName": "Ireland",
          "governmentType": "Republic",
          "capital": "Dublin",
          "aspectRatio": "2:1",
          "colors": [
            "#169B62",
            "#FFFFFF",
            "#FF883E"
          ],
          "commonsFile": "Flag_of_Ireland.svg",
          "svgUrl": "assets/flags/ie_1922.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/45/Flag_of_Ireland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Ireland.svg",
          "symbolism": "Green (Gaelic), orange (Protestant), and white (peace).",
          "whyChanged": "Unfurled in 1848 and 1916; adopted as official state flag upon 1922 independence.",
          "layout": {
            "type": "v3",
            "colors": [
              "#169B62",
              "#FFFFFF",
              "#FF883E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "BEL",
      "name": "Belgium",
      "region": "Western",
      "defaultCapital": "Brussels",
      "flags": [
        {
          "id": "bel_brabant_500",
          "flagFile": "be_1789.svg",
          "startYear": 500,
          "endYear": 1829,
          "regimeName": "Belgian Provinces & Brabant Revolution",
          "shortName": "Belgian States",
          "governmentType": "Confederation",
          "capital": "Brussels",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FCD116",
            "#111111"
          ],
          "commonsFile": "Flag_of_the_United_States_of_Belgium.svg",
          "svgUrl": "assets/flags/be_1789.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_the_United_States_of_Belgium.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States_of_Belgium.svg",
          "symbolism": "Horizontal red, yellow, and black from the Duchy of Brabant arms.",
          "whyChanged": "Raised in 1789 during the Brabant Revolution against Austrian Habsburg rule.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C8102E",
              "#FCD116",
              "#111111"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "bel_kingdom_1830",
          "flagFile": "be_1830.svg",
          "startYear": 1830,
          "endYear": 2026,
          "regimeName": "Kingdom of Belgium",
          "shortName": "Belgium",
          "governmentType": "Monarchy",
          "capital": "Brussels",
          "aspectRatio": "15:13",
          "colors": [
            "#000000",
            "#FDDA24",
            "#EF3340"
          ],
          "commonsFile": "Flag_of_Belgium.svg",
          "svgUrl": "assets/flags/be_1830.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Belgium.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Belgium.svg",
          "symbolism": "Vertical black, gold, and red stripes inspired by Brabant and France.",
          "whyChanged": "Rotated vertically during the 1830 Belgian Revolution against Dutch union.",
          "layout": {
            "type": "v3",
            "colors": [
              "#000000",
              "#FDDA24",
              "#EF3340"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "NLD",
      "name": "Netherlands",
      "region": "Western",
      "defaultCapital": "Amsterdam",
      "flags": [
        {
          "id": "nld_prinsen_500",
          "flagFile": "nl_1572.svg",
          "startYear": 500,
          "endYear": 1659,
          "regimeName": "Dutch Republic (Prinsenvlag)",
          "shortName": "Dutch Republic",
          "governmentType": "Republic",
          "capital": "The Hague",
          "aspectRatio": "3:2",
          "colors": [
            "#FF7F00",
            "#FFFFFF",
            "#0038A8"
          ],
          "commonsFile": "Prinsenvlag.svg",
          "svgUrl": "assets/flags/nl_1572.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Prinsenvlag.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Prinsenvlag.svg",
          "symbolism": "Orange, white, and blue livery of William of Orange.",
          "whyChanged": "Raised by Dutch Sea Beggars in 1572 during the Eighty Years’ War.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FF7F00",
              "#FFFFFF",
              "#0038A8"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "nld_staten_1660",
          "flagFile": "nl_1660.svg",
          "startYear": 1660,
          "endYear": 2026,
          "regimeName": "Dutch Republic & Kingdom of the Netherlands",
          "shortName": "Netherlands",
          "governmentType": "Republic / Monarchy",
          "capital": "Amsterdam",
          "aspectRatio": "3:2",
          "colors": [
            "#AE1C28",
            "#FFFFFF",
            "#21468B"
          ],
          "commonsFile": "Flag_of_the_Netherlands.svg",
          "svgUrl": "assets/flags/nl_1660.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Flag_of_the_Netherlands.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Netherlands.svg",
          "symbolism": "Red, white, and cobalt blue Statenvlag.",
          "whyChanged": "Red replaced orange for naval visibility and republican States General identity.",
          "layout": {
            "type": "h3",
            "colors": [
              "#AE1C28",
              "#FFFFFF",
              "#21468B"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LUX",
      "name": "Luxembourg",
      "region": "Western",
      "defaultCapital": "Luxembourg City",
      "microstateCoords": [
        6.13,
        49.61
      ],
      "flags": [
        {
          "id": "lux_duchy_500",
          "flagFile": "lu_1845.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "County, Duchy & Grand Duchy of Luxembourg",
          "shortName": "Luxembourg",
          "governmentType": "Grand Duchy",
          "capital": "Luxembourg City",
          "aspectRatio": "5:3",
          "colors": [
            "#EA141D",
            "#FFFFFF",
            "#51ADDA"
          ],
          "commonsFile": "Flag_of_Luxembourg.svg",
          "svgUrl": "assets/flags/lu_1845.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Luxembourg.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Luxembourg.svg",
          "symbolism": "Red, white, and sky-blue horizontal stripes from the Limbourg-Luxembourg lion arms.",
          "whyChanged": "Adopted in 1845–1848 using sky blue to distinguish it from the Netherlands.",
          "layout": {
            "type": "h3",
            "colors": [
              "#EA141D",
              "#FFFFFF",
              "#51ADDA"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "MCO",
      "name": "Monaco",
      "region": "Western",
      "defaultCapital": "Monaco",
      "microstateCoords": [
        7.42,
        43.73
      ],
      "flags": [
        {
          "id": "mco_grimaldi_500",
          "flagFile": "mc_1881.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Lordship & Principality of Monaco (Grimaldi)",
          "shortName": "Monaco",
          "governmentType": "Principality",
          "capital": "Monaco",
          "aspectRatio": "5:4",
          "colors": [
            "#CE1126",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Monaco.svg",
          "svgUrl": "assets/flags/mc_1881.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Flag_of_Monaco.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Monaco.svg",
          "symbolism": "Red and white heraldic bicolour of the House of Grimaldi.",
          "whyChanged": "Derived from Grimaldi lozengy arms since 1339 and codified in 1881.",
          "layout": {
            "type": "h2",
            "colors": [
              "#CE1126",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ESP",
      "name": "Spain",
      "region": "Southern",
      "defaultCapital": "Madrid",
      "flags": [
        {
          "id": "esp_castile_500",
          "flagFile": "es_1230.svg",
          "startYear": 500,
          "endYear": 1505,
          "regimeName": "Kingdom of Castile and León",
          "shortName": "Castile & León",
          "governmentType": "Monarchy",
          "capital": "Toledo / Burgos",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FCD116",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Castile_and_León.svg",
          "svgUrl": "assets/flags/es_1230.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/Flag_of_Castile_and_Le%C3%B3n.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Castile_and_Le%C3%B3n.svg",
          "symbolism": "Quartered castles of Castile and lions of León.",
          "whyChanged": "Core Christian kingdom of central Iberia united with Aragon in 1469.",
          "layout": {
            "type": "quarter",
            "colors": [
              "#C8102E",
              "#FFFFFF",
              "#FFFFFF",
              "#C8102E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "esp_burgundy_1506",
          "flagFile": "es_1506.svg",
          "startYear": 1506,
          "endYear": 1784,
          "regimeName": "Spanish Empire (Cross of Burgundy)",
          "shortName": "Spanish Empire",
          "governmentType": "Empire",
          "capital": "Madrid",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#AD1519"
          ],
          "commonsFile": "Flag_of_Cross_of_Burgundy.svg",
          "svgUrl": "assets/flags/es_1506.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Flag_of_Cross_of_Burgundy.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Cross_of_Burgundy.svg",
          "symbolism": "Red raguly saltire on white brought by Philip the Handsome.",
          "whyChanged": "Flew across Spanish Habsburg tercios and overseas colonies for nearly 300 years.",
          "layout": {
            "type": "saltire",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#AD1519",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "esp_rojigualda_1785",
          "flagFile": "es_1785.svg",
          "startYear": 1785,
          "endYear": 1930,
          "regimeName": "Kingdom of Spain (Rojigualda)",
          "shortName": "Kingdom of Spain",
          "governmentType": "Monarchy",
          "capital": "Madrid",
          "aspectRatio": "3:2",
          "colors": [
            "#AA151B",
            "#F1BF00"
          ],
          "commonsFile": "Flag_of_Spain_(1785-1873_and_1875-1931).svg",
          "svgUrl": "assets/flags/es_1785.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Flag_of_Spain_(1785-1873_and_1875-1931).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Spain_(1785-1873_and_1875-1931).svg",
          "symbolism": "Red-yellow-red bands with crowned Bourbon oval shield.",
          "whyChanged": "Charles III introduced bright red and gold in 1785 for clear identification at sea.",
          "layout": {
            "type": "h3",
            "colors": [
              "#AA151B",
              "#F1BF00",
              "#AA151B"
            ],
            "ratios": [
              1,
              2,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.33
          }
        },
        {
          "id": "esp_republic_1931",
          "flagFile": "es_1931.svg",
          "startYear": 1931,
          "endYear": 1938,
          "regimeName": "Second Spanish Republic",
          "shortName": "Spanish Republic",
          "governmentType": "Republic",
          "capital": "Madrid",
          "aspectRatio": "3:2",
          "colors": [
            "#AA151B",
            "#F1BF00",
            "#630B57"
          ],
          "commonsFile": "Flag_of_the_Second_Spanish_Republic.svg",
          "svgUrl": "assets/flags/es_1931.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/Flag_of_the_Second_Spanish_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Second_Spanish_Republic.svg",
          "symbolism": "Red, yellow, and Castilian murrey-purple tricolour.",
          "whyChanged": "Adopted upon Alfonso XIII’s abdication in 1931.",
          "layout": {
            "type": "h3",
            "colors": [
              "#AA151B",
              "#F1BF00",
              "#630B57"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.33
          }
        },
        {
          "id": "esp_franco_1939",
          "flagFile": "es_1945.svg",
          "startYear": 1939,
          "endYear": 1980,
          "regimeName": "Spanish State (Francoist Spain)",
          "shortName": "Francoist Spain",
          "governmentType": "Dictatorship",
          "capital": "Madrid",
          "aspectRatio": "3:2",
          "colors": [
            "#AA151B",
            "#F1BF00",
            "#111111"
          ],
          "commonsFile": "Flag_of_Spain_(1945–1977).svg",
          "svgUrl": "assets/flags/es_1945.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/33/Flag_of_Spain_(1945%E2%80%931977).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Spain_(1945%E2%80%931977).svg",
          "symbolism": "Rojigualda with the black Eagle of St. John and Pillars of Hercules.",
          "whyChanged": "Nationalist Civil War victory restored red-gold-red with the Imperial Eagle.",
          "layout": {
            "type": "h3",
            "colors": [
              "#AA151B",
              "#F1BF00",
              "#AA151B"
            ],
            "ratios": [
              1,
              2,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.33
          }
        },
        {
          "id": "esp_modern_1981",
          "flagFile": "es_1981.svg",
          "startYear": 1981,
          "endYear": 2026,
          "regimeName": "Kingdom of Spain (Constitutional)",
          "shortName": "Spain",
          "governmentType": "Monarchy",
          "capital": "Madrid",
          "aspectRatio": "3:2",
          "colors": [
            "#AA151B",
            "#F1BF00"
          ],
          "commonsFile": "Flag_of_Spain.svg",
          "svgUrl": "assets/flags/es_1981.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg",
          "symbolism": "Rojigualda bearing the democratic royal coat of arms.",
          "whyChanged": "Adopted in 1981 under Spain’s democratic 1978 Constitution.",
          "layout": {
            "type": "h3",
            "colors": [
              "#AA151B",
              "#F1BF00",
              "#AA151B"
            ],
            "ratios": [
              1,
              2,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.33
          }
        }
      ]
    },
    {
      "code": "CRD",
      "name": "Al-Andalus (Córdoba / Almohads)",
      "region": "Southern",
      "defaultCapital": "Córdoba / Seville",
      "flags": [
        {
          "id": "crd_umayyad_500",
          "flagFile": "crd_756.svg",
          "startYear": 500,
          "endYear": 1031,
          "regimeName": "Emirate & Caliphate of Córdoba",
          "shortName": "Caliphate of Córdoba",
          "governmentType": "Caliphate",
          "capital": "Córdoba",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#166534"
          ],
          "commonsFile": "Umayyad_Flag.svg",
          "svgUrl": "assets/flags/crd_756.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Umayyad_Flag.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Umayyad_Flag.svg",
          "symbolism": "White banner of the Umayyad Caliphate in Al-Andalus.",
          "whyChanged": "Governed most of Iberia from Córdoba during Europe’s early Middle Ages.",
          "layout": {
            "type": "solid",
            "colors": [
              "#F8FAFC"
            ],
            "ratios": null,
            "bg": "#F8FAFC",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "crd_almohad_1032",
          "flagFile": "crd_1147.svg",
          "startYear": 1032,
          "endYear": 1492,
          "regimeName": "Almoravid, Almohad & Nasrid Al-Andalus",
          "shortName": "Almohad / Granada",
          "governmentType": "Caliphate / Emirate",
          "capital": "Seville / Granada",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0F172A",
            "#B91C1C"
          ],
          "commonsFile": "Almohad_flag.svg",
          "svgUrl": "assets/flags/crd_1147.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Almohad_flag.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Almohad_flag.svg",
          "symbolism": "White Almohad standard bearing the geometric chessboard medallion.",
          "whyChanged": "Flew across southern Iberia until the 1492 fall of Granada.",
          "layout": {
            "type": "solid",
            "colors": [
              "#F8FAFC"
            ],
            "ratios": null,
            "bg": "#F8FAFC",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ARA",
      "name": "Crown of Aragon",
      "region": "Southern",
      "defaultCapital": "Zaragoza / Barcelona",
      "flags": [
        {
          "id": "ara_senyera_500",
          "flagFile": "es_aragon.svg",
          "startYear": 500,
          "endYear": 1715,
          "regimeName": "Crown of Aragon (Señal Real)",
          "shortName": "Crown of Aragon",
          "governmentType": "Monarchy",
          "capital": "Zaragoza",
          "aspectRatio": "3:2",
          "colors": [
            "#FCDD09",
            "#DA121A"
          ],
          "commonsFile": "Siñal_d'Aragón.svg",
          "svgUrl": "assets/flags/es_aragon.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/Si%C3%B1al_d'Arag%C3%B3n.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Si%C3%B1al_d'Arag%C3%B3n.svg",
          "symbolism": "Four red bars on gold — Europe’s oldest surviving striped arms.",
          "whyChanged": "Flown across Aragon, Catalonia, Valencia, and the western Mediterranean until 1715.",
          "layout": {
            "type": "stripes",
            "colors": [
              "#FCDD09",
              "#DA121A",
              "#FCDD09",
              "#DA121A",
              "#FCDD09",
              "#DA121A",
              "#FCDD09",
              "#DA121A",
              "#FCDD09"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "PRT",
      "name": "Portugal",
      "region": "Southern",
      "defaultCapital": "Lisbon",
      "flags": [
        {
          "id": "prt_county_500",
          "flagFile": "pt_1095.svg",
          "startYear": 500,
          "endYear": 1184,
          "regimeName": "County & Early Kingdom of Portugal",
          "shortName": "County of Portugal",
          "governmentType": "Monarchy",
          "capital": "Guimarães",
          "aspectRatio": "1:1",
          "colors": [
            "#FFFFFF",
            "#0038A8"
          ],
          "commonsFile": "PortugueseFlag1095.svg",
          "svgUrl": "assets/flags/pt_1095.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0d/PortugueseFlag1095.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:PortugueseFlag1095.svg",
          "symbolism": "Azure cross on silver-white carried by Afonso Henriques.",
          "whyChanged": "Symbolized Portuguese independence from León in 1139–1143.",
          "layout": {
            "type": "cross",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#0038A8",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "prt_quinas_1185",
          "flagFile": "pt_1495.svg",
          "startYear": 1185,
          "endYear": 1640,
          "regimeName": "Kingdom of Portugal (Quinas)",
          "shortName": "Kingdom of Portugal",
          "governmentType": "Monarchy",
          "capital": "Lisbon",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0038A8",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Portugal_(1495).svg",
          "svgUrl": "assets/flags/pt_1495.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Flag_of_Portugal_(1495).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Portugal_(1495).svg",
          "symbolism": "Five blue Quinas shields bordered by golden castles.",
          "whyChanged": "Carried across global oceans during the Portuguese Age of Discovery.",
          "layout": {
            "type": "solid",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "prt_monarchy_1641",
          "flagFile": "pt_1830.svg",
          "startYear": 1641,
          "endYear": 1910,
          "regimeName": "Constitutional Kingdom of Portugal",
          "shortName": "Portuguese Monarchy",
          "governmentType": "Monarchy",
          "capital": "Lisbon",
          "aspectRatio": "3:2",
          "colors": [
            "#0038A8",
            "#FFFFFF",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_Portugal_(1830).svg",
          "svgUrl": "assets/flags/pt_1830.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Flag_of_Portugal_(1830).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Portugal_(1830).svg",
          "symbolism": "Blue and white vertical bicolour bearing the royal arms.",
          "whyChanged": "Adopted after the 1820 Liberal Revolution.",
          "layout": {
            "type": "v2",
            "colors": [
              "#0038A8",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "prt_republic_1911",
          "flagFile": "pt_1911.svg",
          "startYear": 1911,
          "endYear": 2026,
          "regimeName": "Portuguese Republic",
          "shortName": "Portugal",
          "governmentType": "Republic",
          "capital": "Lisbon",
          "aspectRatio": "3:2",
          "colors": [
            "#006600",
            "#FF0000",
            "#FFFF00"
          ],
          "commonsFile": "Flag_of_Portugal.svg",
          "svgUrl": "assets/flags/pt_1911.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Portugal.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Portugal.svg",
          "symbolism": "Green and red centered on the golden Armillary Sphere and Quinas.",
          "whyChanged": "Adopted following the October 1910 republican revolution.",
          "layout": {
            "type": "v2",
            "colors": [
              "#046A38",
              "#DA291C"
            ],
            "ratios": [
              2,
              3
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.4
          }
        }
      ]
    },
    {
      "code": "AND",
      "name": "Andorra",
      "region": "Southern",
      "defaultCapital": "Andorra la Vella",
      "microstateCoords": [
        1.52,
        42.51
      ],
      "flags": [
        {
          "id": "and_co_principality_500",
          "flagFile": "ad_1866.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Co-Principality of Andorra",
          "shortName": "Andorra",
          "governmentType": "Co-Principality",
          "capital": "Andorra la Vella",
          "aspectRatio": "10:7",
          "colors": [
            "#0018A8",
            "#FEDF00",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Andorra.svg",
          "svgUrl": "assets/flags/ad_1866.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Andorra.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Andorra.svg",
          "symbolism": "Blue, yellow, and red blending France and Spain/Urgell with the Andorran shield.",
          "whyChanged": "Adopted in 1866 under the dual patronage of France and the Bishop of Urgell.",
          "layout": {
            "type": "v3",
            "colors": [
              "#0018A8",
              "#FEDF00",
              "#D52B1E"
            ],
            "ratios": [
              1,
              1.3,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ITA",
      "name": "Italy",
      "region": "Southern",
      "defaultCapital": "Rome",
      "flags": [
        {
          "id": "ita_lombard_500",
          "flagFile": "it_1797.svg",
          "startYear": 500,
          "endYear": 1847,
          "regimeName": "Italian Communes & Cisalpine Tricolore",
          "shortName": "Italian States",
          "governmentType": "Republics / Duchies",
          "capital": "Milan / Florence",
          "aspectRatio": "3:2",
          "colors": [
            "#009246",
            "#FFFFFF",
            "#CE2B37"
          ],
          "commonsFile": "Flag_of_Italy.svg",
          "svgUrl": "assets/flags/it_1797.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Flag_of_Italy.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Italy.svg",
          "symbolism": "Green, white, and red Italian Tricolore born in Reggio Emilia (1797).",
          "whyChanged": "United northern Italian civic guards during the Napoleonic era.",
          "layout": {
            "type": "v3",
            "colors": [
              "#009246",
              "#FFFFFF",
              "#CE2B37"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ita_savoy_1848",
          "flagFile": "it_1861.svg",
          "startYear": 1848,
          "endYear": 1945,
          "regimeName": "Kingdom of Italy (House of Savoy)",
          "shortName": "Kingdom of Italy",
          "governmentType": "Monarchy",
          "capital": "Turin / Rome",
          "aspectRatio": "3:2",
          "colors": [
            "#009246",
            "#FFFFFF",
            "#CE2B37",
            "#0038A8"
          ],
          "commonsFile": "Flag_of_Italy_(1861-1946).svg",
          "svgUrl": "assets/flags/it_1861.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Flag_of_Italy_(1861-1946).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Italy_(1861-1946).svg",
          "symbolism": "Italian Tricolore charged with the crowned Savoy shield.",
          "whyChanged": "Led Italian unification (Risorgimento) under Victor Emmanuel II.",
          "layout": {
            "type": "v3",
            "colors": [
              "#009246",
              "#FFFFFF",
              "#CE2B37"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ita_republic_1946",
          "flagFile": "it_1946.svg",
          "startYear": 1946,
          "endYear": 2026,
          "regimeName": "Italian Republic",
          "shortName": "Italy",
          "governmentType": "Republic",
          "capital": "Rome",
          "aspectRatio": "3:2",
          "colors": [
            "#009246",
            "#FFFFFF",
            "#CE2B37"
          ],
          "commonsFile": "Flag_of_Italy.svg",
          "svgUrl": "assets/flags/it_1946.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Flag_of_Italy.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Italy.svg",
          "symbolism": "Unadorned green, white, and red vertical tricolour.",
          "whyChanged": "The June 1946 constitutional referendum abolished the monarchy.",
          "layout": {
            "type": "v3",
            "colors": [
              "#009246",
              "#FFFFFF",
              "#CE2B37"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "VEN",
      "name": "Republic of Venice",
      "region": "Southern",
      "defaultCapital": "Venice",
      "flags": [
        {
          "id": "ven_san_marco_500",
          "flagFile": "it_venice.svg",
          "startYear": 500,
          "endYear": 1797,
          "regimeName": "Most Serene Republic of Venice",
          "shortName": "Republic of Venice",
          "governmentType": "Maritime Republic",
          "capital": "Venice",
          "aspectRatio": "2:1",
          "colors": [
            "#C8102E",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_the_Republic_of_Venice.svg",
          "svgUrl": "assets/flags/it_venice.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_the_Republic_of_Venice.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Republic_of_Venice.svg",
          "symbolism": "Winged Lion of Saint Mark on crimson bordered by six sestieri tails.",
          "whyChanged": "Dominated Adriatic and Eastern Mediterranean trade for a millennium until 1797.",
          "layout": {
            "type": "solid",
            "colors": [
              "#B91C1C"
            ],
            "ratios": null,
            "bg": "#B91C1C",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SAR",
      "name": "Kingdom of Sardinia / Savoy",
      "region": "Southern",
      "defaultCapital": "Turin",
      "flags": [
        {
          "id": "sar_savoy_500",
          "flagFile": "it_sardinia.svg",
          "startYear": 500,
          "endYear": 1861,
          "regimeName": "Duchy of Savoy & Kingdom of Sardinia",
          "shortName": "Savoy / Sardinia",
          "governmentType": "Monarchy",
          "capital": "Turin",
          "aspectRatio": "3:2",
          "colors": [
            "#0038A8",
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Kingdom_of_Sardinia.svg",
          "svgUrl": "assets/flags/it_sardinia.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/82/Flag_of_the_Kingdom_of_Sardinia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Kingdom_of_Sardinia.svg",
          "symbolism": "Royal blue field bearing the quartered Savoy and St. George cross canton.",
          "whyChanged": "Piedmont-Sardinia unified Italy into the Kingdom of Italy in 1861.",
          "layout": {
            "type": "solid",
            "colors": [
              "#0038A8"
            ],
            "ratios": null,
            "bg": "#0038A8",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SIC",
      "name": "Kingdom of Two Sicilies / Naples",
      "region": "Southern",
      "defaultCapital": "Naples",
      "flags": [
        {
          "id": "sic_bourbon_500",
          "flagFile": "it_sicilies.svg",
          "startYear": 500,
          "endYear": 1861,
          "regimeName": "Kingdoms of Naples, Sicily & Two Sicilies",
          "shortName": "Two Sicilies",
          "governmentType": "Monarchy",
          "capital": "Naples / Palermo",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#C8102E",
            "#0038A8"
          ],
          "commonsFile": "Flag_of_the_Kingdom_of_the_Two_Sicilies_(1816).svg",
          "svgUrl": "assets/flags/it_sicilies.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_the_Kingdom_of_the_Two_Sicilies_(1816).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Kingdom_of_the_Two_Sicilies_(1816).svg",
          "symbolism": "White banner bearing the Bourbon-Two Sicilies royal coat of arms.",
          "whyChanged": "Governed southern Italy and Sicily until Garibaldi’s 1860–61 expedition.",
          "layout": {
            "type": "solid",
            "colors": [
              "#F8FAFC"
            ],
            "ratios": null,
            "bg": "#F8FAFC",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "PAP",
      "name": "Papal States",
      "region": "Southern",
      "defaultCapital": "Rome",
      "flags": [
        {
          "id": "pap_early_500",
          "flagFile": "pap_1523.svg",
          "startYear": 500,
          "endYear": 1807,
          "regimeName": "Papal States (Keys of St. Peter Banner)",
          "shortName": "Papal States",
          "governmentType": "Theocracy",
          "capital": "Rome",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_the_Papal_States,_ca._1523.svg",
          "svgUrl": "assets/flags/pap_1523.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_the_Papal_States,_ca._1523.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Papal_States%2C_ca._1523.svg",
          "symbolism": "Crimson and gold papal war/state standard bearing crossed Keys and Papal Tiara.",
          "whyChanged": "Governed central Italy across the Middle Ages and Renaissance until Napoleon’s annexation in 1808.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pap_1808",
          "flagFile": "pap_1808.svg",
          "startYear": 1808,
          "endYear": 1870,
          "regimeName": "Papal States (Yellow & White Banner)",
          "shortName": "Papal States",
          "governmentType": "Theocracy",
          "capital": "Rome",
          "aspectRatio": "3:2",
          "colors": [
            "#FFE000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Papal_States_(1808-1870).svg",
          "svgUrl": "assets/flags/pap_1808.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Flag_of_the_Papal_States_(1808-1870).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Papal_States_(1808-1870).svg",
          "symbolism": "Gold and white vertical/diagonal papal state flag adopted under Pope Pius VII.",
          "whyChanged": "Replaced traditional Roman crimson-gold in 1808 and flew until the 1870 Capture of Rome.",
          "layout": {
            "type": "v2",
            "colors": [
              "#FFE000",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "VAT",
      "name": "Vatican City (Holy See)",
      "region": "Southern",
      "defaultCapital": "Vatican City",
      "microstateCoords": [
        12.45,
        41.9
      ],
      "flags": [
        {
          "id": "vat_papal_500",
          "flagFile": "va_1808.svg",
          "startYear": 500,
          "endYear": 1870,
          "regimeName": "Holy See / Papal States",
          "shortName": "Holy See",
          "governmentType": "Theocracy",
          "capital": "Rome",
          "aspectRatio": "3:2",
          "colors": [
            "#FFE000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Papal_States_(1808-1870).svg",
          "svgUrl": "assets/flags/va_1808.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Flag_of_the_Papal_States_(1808-1870).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Papal_States_(1808-1870).svg",
          "symbolism": "Gold and white banner of the Holy See.",
          "whyChanged": "Precursor to the 1929 Vatican City State flag.",
          "layout": {
            "type": "v2",
            "colors": [
              "#FFE000",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "vat_vatican_1871",
          "flagFile": "va_1929.svg",
          "startYear": 1871,
          "endYear": 2026,
          "regimeName": "Vatican City State (Holy See)",
          "shortName": "Vatican City",
          "governmentType": "Theocracy",
          "capital": "Vatican City",
          "aspectRatio": "1:1",
          "colors": [
            "#FFE000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Vatican_City.svg",
          "svgUrl": "assets/flags/va_1929.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_the_Vatican_City.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Vatican_City.svg",
          "symbolism": "Gold and white square flag with crossed Keys of St. Peter and Tiara.",
          "whyChanged": "Confirmed by the 1929 Lateran Treaty establishing Vatican City.",
          "layout": {
            "type": "v2",
            "colors": [
              "#FFE000",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SMR",
      "name": "San Marino",
      "region": "Southern",
      "defaultCapital": "City of San Marino",
      "microstateCoords": [
        12.46,
        43.94
      ],
      "flags": [
        {
          "id": "smr_republic_500",
          "flagFile": "sm_1862.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Most Serene Republic of San Marino",
          "shortName": "San Marino",
          "governmentType": "Republic",
          "capital": "San Marino",
          "aspectRatio": "4:3",
          "colors": [
            "#FFFFFF",
            "#5EB6E4"
          ],
          "commonsFile": "Flag_of_San_Marino.svg",
          "svgUrl": "assets/flags/sm_1862.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_San_Marino.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_San_Marino.svg",
          "symbolism": "White (peace/snow) and sky-blue (liberty) with the Three Towers of Monte Titano.",
          "whyChanged": "World’s oldest surviving republic (founded 301 CE); flag standardized in 1862.",
          "layout": {
            "type": "h2",
            "colors": [
              "#FFFFFF",
              "#5EB6E4"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "MLT",
      "name": "Malta",
      "region": "Southern",
      "defaultCapital": "Valletta",
      "microstateCoords": [
        14.51,
        35.9
      ],
      "flags": [
        {
          "id": "mlt_knights_500",
          "flagFile": "mt_1530.svg",
          "startYear": 500,
          "endYear": 1813,
          "regimeName": "Order of Saint John (Knights of Malta)",
          "shortName": "Malta (Knights)",
          "governmentType": "Monastic Order",
          "capital": "Valletta",
          "aspectRatio": "3:2",
          "colors": [
            "#CE1126",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Sovereign_Military_Order_of_Malta.svg",
          "svgUrl": "assets/flags/mt_1530.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Flag_of_the_Sovereign_Military_Order_of_Malta.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Sovereign_Military_Order_of_Malta.svg",
          "symbolism": "Crimson banner with the white cross of the Knights of St. John.",
          "whyChanged": "Held Malta from 1530 through the Great Siege of 1565 until formal cession to Britain.",
          "layout": {
            "type": "cross",
            "colors": [
              "#CE1126"
            ],
            "ratios": null,
            "bg": "#CE1126",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mlt_colony_1814",
          "flagFile": "mt_1923.svg",
          "startYear": 1814,
          "endYear": 1963,
          "regimeName": "Crown Colony of Malta (British Empire)",
          "shortName": "British Malta",
          "governmentType": "Colony",
          "capital": "Valletta",
          "aspectRatio": "2:1",
          "colors": [
            "#012169",
            "#FFFFFF",
            "#CF142B"
          ],
          "commonsFile": "Flag_of_Malta_(1923–1943).svg",
          "svgUrl": "assets/flags/mt_1923.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Malta_(1923%E2%80%931943).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Malta_(1923%E2%80%931943).svg",
          "symbolism": "British Blue Ensign defaced with the white-and-red shield of Malta.",
          "whyChanged": "Adopted while Malta served as Britain’s Mediterranean naval headquarters from the 1814 Treaty of Paris until 1964 independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#012169"
            ],
            "ratios": null,
            "bg": "#012169",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mlt_modern_1964",
          "flagFile": "mt_1964.svg",
          "startYear": 1964,
          "endYear": 2026,
          "regimeName": "State & Republic of Malta",
          "shortName": "Malta",
          "governmentType": "Republic",
          "capital": "Valletta",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#CF142B"
          ],
          "commonsFile": "Flag_of_Malta.svg",
          "svgUrl": "assets/flags/mt_1964.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/73/Flag_of_Malta.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Malta.svg",
          "symbolism": "White and red bicolour bearing the George Cross in the upper hoist.",
          "whyChanged": "Adopted upon independence in 1964 honoring WWII gallantry.",
          "layout": {
            "type": "v2",
            "colors": [
              "#FFFFFF",
              "#CF142B"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "GRC",
      "name": "Greece",
      "region": "Southern",
      "defaultCapital": "Athens",
      "flags": [
        {
          "id": "grc_byz_500",
          "flagFile": "gr_1400.svg",
          "startYear": 500,
          "endYear": 1821,
          "regimeName": "Byzantine & Orthodox Rum Heritage",
          "shortName": "Byzantine Greece",
          "governmentType": "Empire",
          "capital": "Constantinople",
          "aspectRatio": "3:2",
          "colors": [
            "#881337",
            "#FCD116"
          ],
          "commonsFile": "Palaiologos_dynasty_flag.svg",
          "svgUrl": "assets/flags/gr_1400.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Palaiologos_dynasty_flag.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Palaiologos_dynasty_flag.svg",
          "symbolism": "Imperial Tetragrammic Cross of the Palaiologoi.",
          "whyChanged": "Embodied Greek Orthodox cultural continuity until the 1821 War of Independence.",
          "layout": {
            "type": "cross",
            "colors": [
              "#881337"
            ],
            "ratios": null,
            "bg": "#881337",
            "cross": "#FCD116",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "grc_kingdom_1822",
          "flagFile": "gr_1822.svg",
          "startYear": 1822,
          "endYear": 1969,
          "regimeName": "Kingdom & Early Republic of Greece",
          "shortName": "Kingdom of Greece",
          "governmentType": "Monarchy",
          "capital": "Athens",
          "aspectRatio": "3:2",
          "colors": [
            "#0D5EAF",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Greece_(1822-1978).svg",
          "svgUrl": "assets/flags/gr_1822.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Flag_of_Greece_(1822-1978).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Greece_(1822-1978).svg",
          "symbolism": "White Greek cross centered on Aegean blue.",
          "whyChanged": "Adopted at the 1822 Epidaurus National Assembly.",
          "layout": {
            "type": "cross",
            "colors": [
              "#0D5EAF"
            ],
            "ratios": null,
            "bg": "#0D5EAF",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "grc_modern_1970",
          "flagFile": "gr_1978.svg",
          "startYear": 1970,
          "endYear": 2026,
          "regimeName": "Hellenic Republic",
          "shortName": "Greece",
          "governmentType": "Republic",
          "capital": "Athens",
          "aspectRatio": "3:2",
          "colors": [
            "#0D5EAF",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Greece.svg",
          "svgUrl": "assets/flags/gr_1978.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Greece.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Greece.svg",
          "symbolism": "Nine blue-and-white stripes with canton cross.",
          "whyChanged": "Made sole national flag in 1978 after restoration of democracy.",
          "layout": {
            "type": "stripes",
            "colors": [
              "#0D5EAF",
              "#FFFFFF",
              "#0D5EAF",
              "#FFFFFF",
              "#0D5EAF",
              "#FFFFFF",
              "#0D5EAF",
              "#FFFFFF",
              "#0D5EAF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "CYP",
      "name": "Cyprus",
      "region": "Southern",
      "defaultCapital": "Nicosia",
      "microstateCoords": [
        33.38,
        35.19
      ],
      "flags": [
        {
          "id": "cyp_lusignan_500",
          "flagFile": "cy_1192.svg",
          "startYear": 500,
          "endYear": 1877,
          "regimeName": "Byzantine, Lusignan, Venetian & Ottoman Cyprus",
          "shortName": "Cyprus (Historical)",
          "governmentType": "Monarchy / Province",
          "capital": "Nicosia",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#FCD116",
            "#C8102E"
          ],
          "commonsFile": "Coat_of_Arms_of_the_House_of_Lusignan_(Kings_of_Cyprus_and_Jerusalem).svg",
          "svgUrl": "assets/flags/cy_1192.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Coat_of_Arms_of_the_House_of_Lusignan_(Kings_of_Cyprus_and_Jerusalem).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Coat_of_Arms_of_the_House_of_Lusignan_(Kings_of_Cyprus_and_Jerusalem).svg",
          "symbolism": "Quartered Jerusalem cross, Lusignan bars, and Armenian/Cypriot lions.",
          "whyChanged": "Crusader Kingdom of Cyprus ruled the island before Venetian and Ottoman administration.",
          "layout": {
            "type": "quarter",
            "colors": [
              "#FFFFFF",
              "#93C5FD",
              "#FCD116",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "cyp_colony_1878",
          "flagFile": "cy_1922.svg",
          "startYear": 1878,
          "endYear": 1959,
          "regimeName": "British Cyprus (Protectorate & Crown Colony)",
          "shortName": "British Cyprus",
          "governmentType": "Colony",
          "capital": "Nicosia",
          "aspectRatio": "2:1",
          "colors": [
            "#012169",
            "#C8102E",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_Cyprus_(1922–1960).svg",
          "svgUrl": "assets/flags/cy_1922.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Flag_of_Cyprus_(1922%E2%80%931960).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Cyprus_(1922%E2%80%931960).svg",
          "symbolism": "British Blue Ensign charged with two crimson lions passant.",
          "whyChanged": "Flown under British colonial administration from the 1878 Cyprus Convention until 1960 independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#012169"
            ],
            "ratios": null,
            "bg": "#012169",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "cyp_modern_1960",
          "flagFile": "cy_1960.svg",
          "startYear": 1960,
          "endYear": 2026,
          "regimeName": "Republic of Cyprus",
          "shortName": "Cyprus",
          "governmentType": "Republic",
          "capital": "Nicosia",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#D57800",
            "#4E5B31"
          ],
          "commonsFile": "Flag_of_Cyprus.svg",
          "svgUrl": "assets/flags/cy_1960.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Flag_of_Cyprus.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Cyprus.svg",
          "symbolism": "Copper-orange island silhouette above crossed olive branches on white.",
          "whyChanged": "Designed in 1960 to unite Greek and Turkish Cypriots under neutral peace emblems.",
          "layout": {
            "type": "solid",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "DEU",
      "name": "Germany (HRE / Reich / FRG)",
      "region": "Central",
      "defaultCapital": "Berlin",
      "flags": [
        {
          "id": "deu_hre_500",
          "flagFile": "de_1400.svg",
          "startYear": 500,
          "endYear": 1806,
          "regimeName": "East Francia & Holy Roman Empire (Reichsadler)",
          "shortName": "Holy Roman Empire",
          "governmentType": "Empire",
          "capital": "Regensburg / Vienna",
          "aspectRatio": "3:2",
          "colors": [
            "#FCD116",
            "#111111",
            "#C8102E"
          ],
          "commonsFile": "Banner_of_the_Holy_Roman_Emperor_with_haloes_(1430-1806).svg",
          "svgUrl": "assets/flags/de_1400.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Banner_of_the_Holy_Roman_Emperor_with_haloes_(1430-1806).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Banner_of_the_Holy_Roman_Emperor_with_haloes_(1430-1806).svg",
          "symbolism": "Imperial black double-headed eagle with golden haloes on gold.",
          "whyChanged": "Emblem of Roman-German imperial dignity until Napoleon dissolved the HRE in 1806.",
          "layout": {
            "type": "solid",
            "colors": [
              "#FCD116"
            ],
            "ratios": null,
            "bg": "#FCD116",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "deu_confed_1807",
          "flagFile": "de_1815.svg",
          "startYear": 1807,
          "endYear": 1847,
          "regimeName": "German Confederation & Pre-1848 Principalities",
          "shortName": "German Confederation",
          "governmentType": "Confederation",
          "capital": "Frankfurt",
          "aspectRatio": "3:2",
          "colors": [
            "#111111",
            "#DD0000",
            "#FFCE00"
          ],
          "commonsFile": "Flag_of_the_German_Confederation_(war).svg",
          "svgUrl": "assets/flags/de_1815.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/10/Flag_of_the_German_Confederation_(war).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_German_Confederation_(war).svg",
          "symbolism": "Black-red-gold emerging from Napoleonic wars of liberation.",
          "whyChanged": "Succeeded the dissolved HRE at the 1815 Congress of Vienna.",
          "layout": {
            "type": "h3",
            "colors": [
              "#111111",
              "#DD0000",
              "#FFCE00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.25
          }
        },
        {
          "id": "deu_1848",
          "flagFile": "de_1848.svg",
          "startYear": 1848,
          "endYear": 1866,
          "regimeName": "1848 Frankfurt Parliament (Schwarz-Rot-Gold)",
          "shortName": "1848 German Reich",
          "governmentType": "Federation",
          "capital": "Frankfurt",
          "aspectRatio": "3:2",
          "colors": [
            "#000000",
            "#DD0000",
            "#FFCE00"
          ],
          "commonsFile": "Flag_of_Germany.svg",
          "svgUrl": "assets/flags/de_1848.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Germany.svg",
          "symbolism": "Black, red, and gold democratic banner.",
          "whyChanged": "Proclaimed by the 1848 March Revolution Frankfurt Parliament.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#DD0000",
              "#FFCE00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "deu_empire_1867",
          "flagFile": "de_1871.svg",
          "startYear": 1867,
          "endYear": 1918,
          "regimeName": "North German Confederation & German Empire",
          "shortName": "German Empire",
          "governmentType": "Empire",
          "capital": "Berlin",
          "aspectRatio": "3:2",
          "colors": [
            "#000000",
            "#FFFFFF",
            "#DD0000"
          ],
          "commonsFile": "Flag_of_the_German_Empire.svg",
          "svgUrl": "assets/flags/de_1871.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Flag_of_the_German_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_German_Empire.svg",
          "symbolism": "Prussian black-white combined with Hanseatic red-white.",
          "whyChanged": "Bismarck unified Germany under Prussian leadership in 1867–1871.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#FFFFFF",
              "#DD0000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "deu_weimar_1919",
          "flagFile": "de_1919.svg",
          "startYear": 1919,
          "endYear": 1932,
          "regimeName": "Weimar Republic",
          "shortName": "Weimar Republic",
          "governmentType": "Republic",
          "capital": "Berlin",
          "aspectRatio": "5:3",
          "colors": [
            "#000000",
            "#DD0000",
            "#FFCE00"
          ],
          "commonsFile": "Flag_of_Germany.svg",
          "svgUrl": "assets/flags/de_1919.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Germany.svg",
          "symbolism": "Restored democratic 1848 black-red-gold tricolour.",
          "whyChanged": "Adopted by the 1919 Weimar Constitution after WWI.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#DD0000",
              "#FFCE00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "deu_reich_1933",
          "flagFile": "de_1935.svg",
          "startYear": 1933,
          "endYear": 1945,
          "regimeName": "German Reich (1933–1945)",
          "shortName": "German Reich",
          "governmentType": "Dictatorship",
          "capital": "Berlin",
          "aspectRatio": "5:3",
          "colors": [
            "#000000",
            "#FFFFFF",
            "#DD0000"
          ],
          "commonsFile": "Flag_of_Germany_(1933–1935).svg",
          "svgUrl": "assets/flags/de_1935.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Germany_(1933%E2%80%931935).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Germany_(1933%E2%80%931935).svg",
          "symbolism": "Imperial black-white-red reinstated alongside regime standards.",
          "whyChanged": "Abolished Weimar black-red-gold until Allied victory in May 1945.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#FFFFFF",
              "#DD0000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "deu_modern_1946",
          "flagFile": "de_1949.svg",
          "startYear": 1946,
          "endYear": 2026,
          "regimeName": "Federal Republic of Germany",
          "shortName": "Germany",
          "governmentType": "Federation",
          "capital": "Bonn / Berlin",
          "aspectRatio": "5:3",
          "colors": [
            "#000000",
            "#DD0000",
            "#FFCE00"
          ],
          "commonsFile": "Flag_of_Germany.svg",
          "svgUrl": "assets/flags/de_1949.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Germany.svg",
          "symbolism": "Constitutional black, red, and gold tricolour.",
          "whyChanged": "Adopted by West Germany in 1949 and kept upon 1990 reunification.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#DD0000",
              "#FFCE00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "PRU",
      "name": "Kingdom of Prussia",
      "region": "Central",
      "defaultCapital": "Berlin / Königsberg",
      "flags": [
        {
          "id": "pru_eagle_500",
          "flagFile": "de_prussia.svg",
          "startYear": 500,
          "endYear": 1918,
          "regimeName": "Duchy & Kingdom of Prussia",
          "shortName": "Prussia",
          "governmentType": "Monarchy",
          "capital": "Königsberg / Berlin",
          "aspectRatio": "3:2",
          "colors": [
            "#111111",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Prussia_(1892-1918).svg",
          "svgUrl": "assets/flags/de_prussia.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Flag_of_Prussia_(1892-1918).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Prussia_(1892-1918).svg",
          "symbolism": "Teutonic black and white bearing the crowned Prussian Black Eagle.",
          "whyChanged": "Rose from the Duchy of Prussia to unify the German Empire in 1871.",
          "layout": {
            "type": "h3",
            "colors": [
              "#111111",
              "#FFFFFF",
              "#111111"
            ],
            "ratios": [
              1,
              4,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "DDR",
      "name": "East Germany (DDR)",
      "region": "Central",
      "defaultCapital": "East Berlin",
      "flags": [
        {
          "id": "ddr_1949",
          "flagFile": "de_ddr_1959.svg",
          "startYear": 1949,
          "endYear": 1990,
          "regimeName": "German Democratic Republic",
          "shortName": "East Germany",
          "governmentType": "Socialist",
          "capital": "East Berlin",
          "aspectRatio": "5:3",
          "colors": [
            "#000000",
            "#DD0000",
            "#FFCE00"
          ],
          "commonsFile": "Flag_of_East_Germany.svg",
          "svgUrl": "assets/flags/de_ddr_1959.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Flag_of_East_Germany.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_East_Germany.svg",
          "symbolism": "Black-red-gold with hammer, compass, and rye wreath.",
          "whyChanged": "Distinguished East Germany during Cold War division until 1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#000000",
              "#DD0000",
              "#FFCE00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "AUT",
      "name": "Austria (Habsburg)",
      "region": "Central",
      "defaultCapital": "Vienna",
      "flags": [
        {
          "id": "aut_babenberg_500",
          "flagFile": "at_1230.svg",
          "startYear": 500,
          "endYear": 1803,
          "regimeName": "Archduchy of Austria (Bindenschild)",
          "shortName": "Austria",
          "governmentType": "Monarchy",
          "capital": "Vienna",
          "aspectRatio": "3:2",
          "colors": [
            "#ED2939",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Austria.svg",
          "svgUrl": "assets/flags/at_1230.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_Austria.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Austria.svg",
          "symbolism": "Red-white-red Babenberg triband documented since 1230.",
          "whyChanged": "Foundational Habsburg hereditary banner.",
          "layout": {
            "type": "h3",
            "colors": [
              "#ED2939",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "aut_empire_1804",
          "flagFile": "at_1804.svg",
          "startYear": 1804,
          "endYear": 1868,
          "regimeName": "Austrian Empire (Habsburg Black-Gold)",
          "shortName": "Austrian Empire",
          "governmentType": "Empire",
          "capital": "Vienna",
          "aspectRatio": "3:2",
          "colors": [
            "#111111",
            "#FFCC00"
          ],
          "commonsFile": "Flag_of_the_Habsburg_Monarchy.svg",
          "svgUrl": "assets/flags/at_1804.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Flag_of_the_Habsburg_Monarchy.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Habsburg_Monarchy.svg",
          "symbolism": "Imperial black over gold bicolour.",
          "whyChanged": "Proclaimed in 1804 as hereditary Habsburg Empire.",
          "layout": {
            "type": "h2",
            "colors": [
              "#111111",
              "#FFCC00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "aut_hungary_1869",
          "flagFile": "at_1869.svg",
          "startYear": 1869,
          "endYear": 1918,
          "regimeName": "Austria-Hungary (Dual Monarchy)",
          "shortName": "Austria-Hungary",
          "governmentType": "Empire",
          "capital": "Vienna / Budapest",
          "aspectRatio": "3:2",
          "colors": [
            "#ED2939",
            "#FFFFFF",
            "#00843D"
          ],
          "commonsFile": "Ensign_of_Austro-Hungarian_civil_fleet_(1869-1918).svg",
          "svgUrl": "assets/flags/at_1869.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Ensign_of_Austro-Hungarian_civil_fleet_(1869-1918).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Ensign_of_Austro-Hungarian_civil_fleet_(1869-1918).svg",
          "symbolism": "Combines Austrian and Hungarian stripes with dual crowned shields.",
          "whyChanged": "Created after the 1867 Austro-Hungarian Compromise.",
          "layout": {
            "type": "h3",
            "colors": [
              "#ED2939",
              "#FFFFFF",
              "#00843D"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "aut_republic_1919",
          "flagFile": "at_1919.svg",
          "startYear": 1919,
          "endYear": 2026,
          "regimeName": "Republic of Austria",
          "shortName": "Austria",
          "governmentType": "Republic",
          "capital": "Vienna",
          "aspectRatio": "3:2",
          "colors": [
            "#ED2939",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Austria.svg",
          "svgUrl": "assets/flags/at_1919.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_Austria.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Austria.svg",
          "symbolism": "Classic red-white-red Bindenschild restored.",
          "whyChanged": "Reverted to 13th-century Babenberg triband after 1918.",
          "layout": {
            "type": "h3",
            "colors": [
              "#ED2939",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "CHE",
      "name": "Switzerland",
      "region": "Central",
      "defaultCapital": "Bern",
      "flags": [
        {
          "id": "che_schwyz_500",
          "flagFile": "ch_1315.svg",
          "startYear": 500,
          "endYear": 1797,
          "regimeName": "Old Swiss Confederacy",
          "shortName": "Swiss Confederacy",
          "governmentType": "Confederation",
          "capital": "Zurich / Lucerne",
          "aspectRatio": "1:1",
          "colors": [
            "#D52B1E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Canton_of_Schwyz.svg",
          "svgUrl": "assets/flags/ch_1315.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Flag_of_Canton_of_Schwyz.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Canton_of_Schwyz.svg",
          "symbolism": "Crimson banner with white canton crosslet.",
          "whyChanged": "United Alpine cantons from 1291 to 1798.",
          "layout": {
            "type": "solid",
            "colors": [
              "#D52B1E"
            ],
            "ratios": null,
            "bg": "#D52B1E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "che_helvetic_1798",
          "flagFile": "ch_1798.svg",
          "startYear": 1798,
          "endYear": 1814,
          "regimeName": "Helvetic Republic",
          "shortName": "Helvetic Republic",
          "governmentType": "Republic",
          "capital": "Aarau / Bern",
          "aspectRatio": "3:2",
          "colors": [
            "#169B62",
            "#D52B1E",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_the_Helvetic_Republic_(French).svg",
          "svgUrl": "assets/flags/ch_1798.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Flag_of_the_Helvetic_Republic_(French).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Helvetic_Republic_(French).svg",
          "symbolism": "Green, red, and yellow sister-republic tricolour.",
          "whyChanged": "Imposed under French revolutionary occupation.",
          "layout": {
            "type": "h3",
            "colors": [
              "#169B62",
              "#D52B1E",
              "#FCD116"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "che_modern_1815",
          "flagFile": "ch_1848.svg",
          "startYear": 1815,
          "endYear": 2026,
          "regimeName": "Swiss Confederation",
          "shortName": "Switzerland",
          "governmentType": "Federation",
          "capital": "Bern",
          "aspectRatio": "1:1",
          "colors": [
            "#FF0000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Switzerland.svg",
          "svgUrl": "assets/flags/ch_1848.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Switzerland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Switzerland.svg",
          "symbolism": "Square crimson field with equilateral white couped cross.",
          "whyChanged": "Standardized in 1840–1848 after Swiss neutrality was restored.",
          "layout": {
            "type": "cross",
            "colors": [
              "#DA291C"
            ],
            "ratios": null,
            "bg": "#DA291C",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LIE",
      "name": "Liechtenstein",
      "region": "Central",
      "defaultCapital": "Vaduz",
      "microstateCoords": [
        9.52,
        47.14
      ],
      "flags": [
        {
          "id": "lie_principality_500",
          "flagFile": "li_1937.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Principality of Liechtenstein",
          "shortName": "Liechtenstein",
          "governmentType": "Principality",
          "capital": "Vaduz",
          "aspectRatio": "5:3",
          "colors": [
            "#002B7F",
            "#CE1126",
            "#FFD83D"
          ],
          "commonsFile": "Flag_of_Liechtenstein.svg",
          "svgUrl": "assets/flags/li_1937.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_Liechtenstein.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Liechtenstein.svg",
          "symbolism": "Royal blue and crimson bearing the golden Princely Crown.",
          "whyChanged": "Added the gold crown in 1937 to distinguish it from Haiti.",
          "layout": {
            "type": "h2",
            "colors": [
              "#002B7F",
              "#CE1126"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "POL",
      "name": "Poland",
      "region": "Central",
      "defaultCapital": "Warsaw",
      "flags": [
        {
          "id": "pol_commonwealth_500",
          "flagFile": "pl_1569.svg",
          "startYear": 500,
          "endYear": 1795,
          "regimeName": "Kingdom of Poland & Polish–Lithuanian Commonwealth",
          "shortName": "Poland–Lithuania",
          "governmentType": "Monarchy",
          "capital": "Kraków / Warsaw",
          "aspectRatio": "3:2",
          "colors": [
            "#DC143C",
            "#FFFFFF",
            "#FCD116"
          ],
          "commonsFile": "Chorągiew_królewska_króla_Zygmunta_III_Wazy.svg",
          "svgUrl": "assets/flags/pl_1569.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Chor%C4%85giew_kr%C3%B3lewska_kr%C3%B3la_Zygmunta_III_Wazy.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Chor%C4%85giew_kr%C3%B3lewska_kr%C3%B3la_Zygmunta_III_Wazy.svg",
          "symbolism": "Crimson-white-crimson banner with White Eagle and Vytis.",
          "whyChanged": "Joined Poland and Lithuania until the 1795 Third Partition.",
          "layout": {
            "type": "h3",
            "colors": [
              "#DC143C",
              "#FFFFFF",
              "#DC143C"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pol_warsaw_1796",
          "flagFile": "pl_1919.svg",
          "startYear": 1796,
          "endYear": 1814,
          "regimeName": "Polish Legions & Duchy of Warsaw",
          "shortName": "Duchy of Warsaw",
          "governmentType": "Duchy",
          "capital": "Warsaw",
          "aspectRatio": "8:5",
          "colors": [
            "#FFFFFF",
            "#DC143C"
          ],
          "commonsFile": "Flag_of_Poland.svg",
          "svgUrl": "assets/flags/pl_1919.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Poland.svg",
          "symbolism": "White and crimson national bicolour.",
          "whyChanged": "Borne by Polish Legions during the Napoleonic era.",
          "layout": {
            "type": "h2",
            "colors": [
              "#FFFFFF",
              "#DC143C"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pol_congress_1815",
          "flagFile": "pl_1815.svg",
          "startYear": 1815,
          "endYear": 1917,
          "regimeName": "Congress Kingdom of Poland (Russian Imperial Union)",
          "shortName": "Congress Poland",
          "governmentType": "Colony / Dependency",
          "capital": "Warsaw",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#DC143C"
          ],
          "commonsFile": "Military_ensign_of_Vistula_Flotilla_of_Congress_Poland.svg",
          "svgUrl": "assets/flags/pl_1815.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Military_ensign_of_Vistula_Flotilla_of_Congress_Poland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Military_ensign_of_Vistula_Flotilla_of_Congress_Poland.svg",
          "symbolism": "White banner with blue St. Andrew’s saltire and crimson Polish White Eagle canton.",
          "whyChanged": "Used in the autonomous Kingdom of Poland established at the 1815 Congress of Vienna under the Russian Emperor.",
          "layout": {
            "type": "saltire",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#0039A6",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pol_modern_1918",
          "flagFile": "pl_1919.svg",
          "startYear": 1918,
          "endYear": 2026,
          "regimeName": "Second & Third Polish Republic",
          "shortName": "Poland",
          "governmentType": "Republic",
          "capital": "Warsaw",
          "aspectRatio": "8:5",
          "colors": [
            "#FFFFFF",
            "#DC143C"
          ],
          "commonsFile": "Flag_of_Poland.svg",
          "svgUrl": "assets/flags/pl_1919.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Poland.svg",
          "symbolism": "White over crimson bicolour derived from the White Eagle shield.",
          "whyChanged": "Codified upon the restoration of Polish independence in 1918.",
          "layout": {
            "type": "h2",
            "colors": [
              "#FFFFFF",
              "#DC143C"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "CZE",
      "name": "Czechia / Czechoslovakia",
      "region": "Central",
      "defaultCapital": "Prague",
      "flags": [
        {
          "id": "cze_bohemia_500",
          "flagFile": "cz_1200.svg",
          "startYear": 500,
          "endYear": 1917,
          "regimeName": "Duchy & Kingdom of Bohemia",
          "shortName": "Bohemia",
          "governmentType": "Monarchy",
          "capital": "Prague",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#D7141A"
          ],
          "commonsFile": "Flag_of_Bohemia.svg",
          "svgUrl": "assets/flags/cz_1200.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_Bohemia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bohemia.svg",
          "symbolism": "White over red bicolour of the Bohemian Lion.",
          "whyChanged": "Endured through Holy Roman and Habsburg eras until 1918.",
          "layout": {
            "type": "h2",
            "colors": [
              "#FFFFFF",
              "#D7141A"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "cze_modern_1918",
          "flagFile": "cz_1920.svg",
          "startYear": 1918,
          "endYear": 2026,
          "regimeName": "Czechoslovakia & Czech Republic",
          "shortName": "Czechia",
          "governmentType": "Republic",
          "capital": "Prague",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#D7141A",
            "#11457E"
          ],
          "commonsFile": "Flag_of_the_Czech_Republic.svg",
          "svgUrl": "assets/flags/cz_1920.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_Czech_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Czech_Republic.svg",
          "symbolism": "Bohemian bicolour distinguished by a blue hoist triangle.",
          "whyChanged": "Adopted in 1920 and retained by Czechia after 1993.",
          "layout": {
            "type": "triangle",
            "colors": [
              "#FFFFFF",
              "#D7141A",
              "#11457E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SVK",
      "name": "Slovakia",
      "region": "Central",
      "defaultCapital": "Bratislava",
      "flags": [
        {
          "id": "svk_revival_500",
          "flagFile": "sk_1848.svg",
          "startYear": 500,
          "endYear": 1992,
          "regimeName": "Nitra / Slovak Revival & 1939–45 Republic",
          "shortName": "Slovakia (Early)",
          "governmentType": "Movement / Republic",
          "capital": "Bratislava",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0B4EA2",
            "#EE1C25"
          ],
          "commonsFile": "Flag_of_Slovakia_(1939–1945).svg",
          "svgUrl": "assets/flags/sk_1848.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Flag_of_Slovakia_(1939%E2%80%931945).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Slovakia_(1939%E2%80%931945).svg",
          "symbolism": "1848 white-blue-red Pan-Slavic tricolour.",
          "whyChanged": "Raised during the 1848 Slovak Uprising.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0B4EA2",
              "#EE1C25"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "svk_modern_1993",
          "flagFile": "sk_1993.svg",
          "startYear": 1993,
          "endYear": 2026,
          "regimeName": "Slovak Republic",
          "shortName": "Slovakia",
          "governmentType": "Republic",
          "capital": "Bratislava",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0B4EA2",
            "#EE1C25"
          ],
          "commonsFile": "Flag_of_Slovakia.svg",
          "svgUrl": "assets/flags/sk_1993.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Flag_of_Slovakia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Slovakia.svg",
          "symbolism": "Tricolour overlaid with the double cross on three Tatra-Fatra-Mátra peaks.",
          "whyChanged": "Added coat of arms upon 1993 independence.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0B4EA2",
              "#EE1C25"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.3
          }
        }
      ]
    },
    {
      "code": "HUN",
      "name": "Hungary",
      "region": "Central",
      "defaultCapital": "Budapest",
      "flags": [
        {
          "id": "hun_kingdom_500",
          "flagFile": "hu_1896.svg",
          "startYear": 500,
          "endYear": 1948,
          "regimeName": "Kingdom of Hungary (Holy Crown)",
          "shortName": "Kingdom of Hungary",
          "governmentType": "Monarchy",
          "capital": "Buda / Budapest",
          "aspectRatio": "3:2",
          "colors": [
            "#CE2939",
            "#FFFFFF",
            "#477050"
          ],
          "commonsFile": "Flag_of_Hungary_(1896-1915).svg",
          "svgUrl": "assets/flags/hu_1896.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Flag_of_Hungary_(1896-1915).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Hungary_(1896-1915).svg",
          "symbolism": "Red-white-green tricolour with St. Stephen’s Crown and arms.",
          "whyChanged": "Combined Árpád stripes and 1848 revolutionary tricolour.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CE2939",
              "#FFFFFF",
              "#477050"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "hun_rakosi_1949",
          "flagFile": "hu_1949.svg",
          "startYear": 1949,
          "endYear": 1956,
          "regimeName": "Hungarian People’s Republic (1956 Era)",
          "shortName": "Hungary (1949–56)",
          "governmentType": "Socialist",
          "capital": "Budapest",
          "aspectRatio": "3:2",
          "colors": [
            "#CE2939",
            "#FFFFFF",
            "#477050"
          ],
          "commonsFile": "Flag_of_Hungary_(1949-1956).svg",
          "svgUrl": "assets/flags/hu_1949.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Flag_of_Hungary_(1949-1956).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Hungary_(1949-1956).svg",
          "symbolism": "Tricolour with Rákosi crest (famously cut out in 1956).",
          "whyChanged": "Imposed 1949–1956 before the Hungarian Revolution.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CE2939",
              "#FFFFFF",
              "#477050"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "hun_modern_1957",
          "flagFile": "hu_1957.svg",
          "startYear": 1957,
          "endYear": 2026,
          "regimeName": "Hungary",
          "shortName": "Hungary",
          "governmentType": "Republic",
          "capital": "Budapest",
          "aspectRatio": "2:1",
          "colors": [
            "#CD2A3E",
            "#FFFFFF",
            "#436F4D"
          ],
          "commonsFile": "Flag_of_Hungary.svg",
          "svgUrl": "assets/flags/hu_1957.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Hungary.svg",
          "symbolism": "Clean red, white, and green horizontal tricolour.",
          "whyChanged": "Removed the Rákosi crest after 1956; kept post-1989.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CD2A3E",
              "#FFFFFF",
              "#436F4D"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "DNK",
      "name": "Denmark",
      "region": "Northern",
      "defaultCapital": "Copenhagen",
      "flags": [
        {
          "id": "dnk_dannebrog_500",
          "flagFile": "dk_1219.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Kingdom of Denmark & Kalmar Union (Dannebrog)",
          "shortName": "Denmark",
          "governmentType": "Monarchy",
          "capital": "Copenhagen",
          "aspectRatio": "37:28",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Denmark.svg",
          "svgUrl": "assets/flags/dk_1219.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Denmark.svg",
          "symbolism": "White Nordic cross on crimson — world’s oldest continuous national flag.",
          "whyChanged": "Dated traditionally to June 15, 1219; inspired all Nordic crosses.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "NOR",
      "name": "Norway",
      "region": "Northern",
      "defaultCapital": "Oslo",
      "flags": [
        {
          "id": "nor_union_500",
          "flagFile": "no_1537.svg",
          "startYear": 500,
          "endYear": 1820,
          "regimeName": "Kingdom of Norway & Denmark–Norway",
          "shortName": "Norway (Union)",
          "governmentType": "Monarchy",
          "capital": "Bergen / Copenhagen",
          "aspectRatio": "37:28",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Denmark.svg",
          "svgUrl": "assets/flags/no_1537.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Denmark.svg",
          "symbolism": "Dannebrog flown across Norway during Dano-Norwegian union.",
          "whyChanged": "Norway shared Denmark’s banner until designing its own cross in 1821.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "nor_modern_1821",
          "flagFile": "no_1821.svg",
          "startYear": 1821,
          "endYear": 2026,
          "regimeName": "Kingdom of Norway",
          "shortName": "Norway",
          "governmentType": "Monarchy",
          "capital": "Oslo",
          "aspectRatio": "22:16",
          "colors": [
            "#BA0C2F",
            "#FFFFFF",
            "#00205B"
          ],
          "commonsFile": "Flag_of_Norway.svg",
          "svgUrl": "assets/flags/no_1821.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Norway.svg",
          "symbolism": "Red, white, and indigo-blue Nordic cross.",
          "whyChanged": "Designed by Fredrik Meltzer in 1821.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#BA0C2F"
            ],
            "ratios": null,
            "bg": "#BA0C2F",
            "cross": "#00205B",
            "fim": "#FFFFFF",
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SWE",
      "name": "Sweden",
      "region": "Northern",
      "defaultCapital": "Stockholm",
      "flags": [
        {
          "id": "swe_vasa_500",
          "flagFile": "se_1569.svg",
          "startYear": 500,
          "endYear": 1843,
          "regimeName": "Kingdom of Sweden (Vasa & Empire)",
          "shortName": "Sweden",
          "governmentType": "Monarchy",
          "capital": "Stockholm",
          "aspectRatio": "8:5",
          "colors": [
            "#006AA7",
            "#FECC00"
          ],
          "commonsFile": "Flag_of_Sweden.svg",
          "svgUrl": "assets/flags/se_1569.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Sweden.svg",
          "symbolism": "Golden Nordic cross on royal blue.",
          "whyChanged": "Adopted after Gustav Vasa’s 1523 independence from the Kalmar Union.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#006AA7"
            ],
            "ratios": null,
            "bg": "#006AA7",
            "cross": "#FECC00",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "swe_union_1844",
          "flagFile": "se_1844.svg",
          "startYear": 1844,
          "endYear": 1905,
          "regimeName": "United Kingdoms of Sweden & Norway",
          "shortName": "Sweden–Norway",
          "governmentType": "Monarchy",
          "capital": "Stockholm",
          "aspectRatio": "8:5",
          "colors": [
            "#006AA7",
            "#FECC00",
            "#BA0C2F"
          ],
          "commonsFile": "Swedish_civil_ensign_(1844–1905).svg",
          "svgUrl": "assets/flags/se_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Swedish_civil_ensign_(1844%E2%80%931905).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Swedish_civil_ensign_(1844%E2%80%931905).svg",
          "symbolism": "Swedish cross with the 1844 union canton (\"Herring Salad\").",
          "whyChanged": "Used during personal union with Norway until 1905.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#006AA7"
            ],
            "ratios": null,
            "bg": "#006AA7",
            "cross": "#FECC00",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "swe_modern_1906",
          "flagFile": "se_1906.svg",
          "startYear": 1906,
          "endYear": 2026,
          "regimeName": "Kingdom of Sweden",
          "shortName": "Sweden",
          "governmentType": "Monarchy",
          "capital": "Stockholm",
          "aspectRatio": "8:5",
          "colors": [
            "#006AA7",
            "#FECC00"
          ],
          "commonsFile": "Flag_of_Sweden.svg",
          "svgUrl": "assets/flags/se_1906.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Sweden.svg",
          "symbolism": "Pure blue and gold Nordic cross.",
          "whyChanged": "Removed union badge after Norway’s 1905 independence.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#006AA7"
            ],
            "ratios": null,
            "bg": "#006AA7",
            "cross": "#FECC00",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "FIN",
      "name": "Finland",
      "region": "Northern",
      "defaultCapital": "Helsinki",
      "flags": [
        {
          "id": "fin_swedish_500",
          "flagFile": "fi_1581.svg",
          "startYear": 500,
          "endYear": 1808,
          "regimeName": "Österland (Swedish Realm)",
          "shortName": "Finland (Swedish)",
          "governmentType": "Monarchy",
          "capital": "Turku",
          "aspectRatio": "8:5",
          "colors": [
            "#006AA7",
            "#FECC00"
          ],
          "commonsFile": "Flag_of_Sweden.svg",
          "svgUrl": "assets/flags/fi_1581.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Sweden.svg",
          "symbolism": "Swedish blue-and-gold cross flown over Finland.",
          "whyChanged": "Finland formed the eastern half of Sweden until 1809.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#006AA7"
            ],
            "ratios": null,
            "bg": "#006AA7",
            "cross": "#FECC00",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fin_russian_1809",
          "flagFile": "fi_1809.svg",
          "startYear": 1809,
          "endYear": 1917,
          "regimeName": "Grand Duchy of Finland (Russian Empire)",
          "shortName": "Grand Duchy of Finland",
          "governmentType": "Autonomous Duchy",
          "capital": "Helsinki",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Russia.svg",
          "svgUrl": "assets/flags/fi_1809.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
          "symbolism": "Russian imperial tricolour flown over the Grand Duchy.",
          "whyChanged": "Annexed by Russia as an autonomous Grand Duchy in 1809.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0039A6",
              "#D52B1E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "fin_modern_1918",
          "flagFile": "fi_1918.svg",
          "startYear": 1918,
          "endYear": 2026,
          "regimeName": "Republic of Finland",
          "shortName": "Finland",
          "governmentType": "Republic",
          "capital": "Helsinki",
          "aspectRatio": "18:11",
          "colors": [
            "#FFFFFF",
            "#002F6C"
          ],
          "commonsFile": "Flag_of_Finland.svg",
          "svgUrl": "assets/flags/fi_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Finland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Finland.svg",
          "symbolism": "Sea-blue Nordic cross on pure white (lakes and snow).",
          "whyChanged": "Adopted in May 1918 after Finnish independence.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#002F6C",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ISL",
      "name": "Iceland",
      "region": "Northern",
      "defaultCapital": "Reykjavík",
      "flags": [
        {
          "id": "isl_early_500",
          "flagFile": "is_1897.svg",
          "startYear": 500,
          "endYear": 1914,
          "regimeName": "Icelandic Commonwealth & Hvítbláinn",
          "shortName": "Iceland (Early)",
          "governmentType": "Commonwealth",
          "capital": "Reykjavík",
          "aspectRatio": "3:2",
          "colors": [
            "#003897",
            "#FFFFFF"
          ],
          "commonsFile": "Hvítbláinn.svg",
          "svgUrl": "assets/flags/is_1897.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/Hv%C3%ADtbl%C3%A1inn.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Hv%C3%ADtbl%C3%A1inn.svg",
          "symbolism": "Blue and white Nordic cross of Icelandic autonomy.",
          "whyChanged": "Precursor to the 1915 national flag.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#003897"
            ],
            "ratios": null,
            "bg": "#003897",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "isl_modern_1915",
          "flagFile": "is_1915.svg",
          "startYear": 1915,
          "endYear": 2026,
          "regimeName": "Kingdom & Republic of Iceland",
          "shortName": "Iceland",
          "governmentType": "Republic",
          "capital": "Reykjavík",
          "aspectRatio": "25:18",
          "colors": [
            "#02529C",
            "#FFFFFF",
            "#DC1E35"
          ],
          "commonsFile": "Flag_of_Iceland.svg",
          "svgUrl": "assets/flags/is_1915.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Iceland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Iceland.svg",
          "symbolism": "Ocean blue, glacier white, and volcanic red cross.",
          "whyChanged": "Approved in 1915; retained by the 1944 Republic.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#02529C"
            ],
            "ratios": null,
            "bg": "#02529C",
            "cross": "#DC1E35",
            "fim": "#FFFFFF",
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "EST",
      "name": "Estonia",
      "region": "Northern",
      "defaultCapital": "Tallinn",
      "flags": [
        {
          "id": "est_livonia_500",
          "flagFile": "ee_1918.svg",
          "startYear": 500,
          "endYear": 1939,
          "regimeName": "Estonian Duchies & First Republic",
          "shortName": "Estonia",
          "governmentType": "Republic",
          "capital": "Tallinn",
          "aspectRatio": "11:7",
          "colors": [
            "#0072CE",
            "#000000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Estonia.svg",
          "svgUrl": "assets/flags/ee_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Flag_of_Estonia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Estonia.svg",
          "symbolism": "Cornflower blue (sky), black (soil), and white (snow/freedom).",
          "whyChanged": "Created by Estonian students in 1881 and hoisted on independence in 1918.",
          "layout": {
            "type": "h3",
            "colors": [
              "#0072CE",
              "#000000",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "est_ssr_1940",
          "flagFile": "ee_1953.svg",
          "startYear": 1940,
          "endYear": 1989,
          "regimeName": "Estonian Soviet Socialist Republic",
          "shortName": "Estonian SSR",
          "governmentType": "Socialist",
          "capital": "Tallinn",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#0055A4",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Estonian_Soviet_Socialist_Republic.svg",
          "svgUrl": "assets/flags/ee_1953.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/52/Flag_of_the_Estonian_Soviet_Socialist_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Estonian_Soviet_Socialist_Republic.svg",
          "symbolism": "Soviet red with Baltic sea-wave pattern.",
          "whyChanged": "Imposed after 1940 Soviet annexation until the Singing Revolution.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#0055A4",
              "#CC0000"
            ],
            "ratios": [
              4,
              1,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "est_modern_1990",
          "flagFile": "ee_1990.svg",
          "startYear": 1990,
          "endYear": 2026,
          "regimeName": "Republic of Estonia",
          "shortName": "Estonia",
          "governmentType": "Republic",
          "capital": "Tallinn",
          "aspectRatio": "11:7",
          "colors": [
            "#0072CE",
            "#000000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Estonia.svg",
          "svgUrl": "assets/flags/ee_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Flag_of_Estonia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Estonia.svg",
          "symbolism": "Restored blue-black-white national tricolour.",
          "whyChanged": "Reinstated as national flag in 1990–1991.",
          "layout": {
            "type": "h3",
            "colors": [
              "#0072CE",
              "#000000",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LVA",
      "name": "Latvia",
      "region": "Northern",
      "defaultCapital": "Riga",
      "flags": [
        {
          "id": "lva_republic_500",
          "flagFile": "lv_1918.svg",
          "startYear": 500,
          "endYear": 1939,
          "regimeName": "Livonia, Courland & First Republic of Latvia",
          "shortName": "Latvia",
          "governmentType": "Republic",
          "capital": "Riga",
          "aspectRatio": "2:1",
          "colors": [
            "#9E3039",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Latvia.svg",
          "svgUrl": "assets/flags/lv_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Latvia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Latvia.svg",
          "symbolism": "Carmine red-white-red attested in the 1279 Livonian Rhymed Chronicle.",
          "whyChanged": "Formalized upon Latvian independence in 1918–1921.",
          "layout": {
            "type": "h3",
            "colors": [
              "#9E3039",
              "#FFFFFF",
              "#9E3039"
            ],
            "ratios": [
              2,
              1,
              2
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lva_ssr_1940",
          "flagFile": "lv_1953.svg",
          "startYear": 1940,
          "endYear": 1989,
          "regimeName": "Latvian Soviet Socialist Republic",
          "shortName": "Latvian SSR",
          "governmentType": "Socialist",
          "capital": "Riga",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#0055A4",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Latvian_Soviet_Socialist_Republic.svg",
          "svgUrl": "assets/flags/lv_1953.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_the_Latvian_Soviet_Socialist_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Latvian_Soviet_Socialist_Republic.svg",
          "symbolism": "Soviet red with Daugava/Baltic wave bars.",
          "whyChanged": "Used during Soviet rule from 1940–1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#0055A4",
              "#CC0000"
            ],
            "ratios": [
              4,
              1,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lva_modern_1990",
          "flagFile": "lv_1990.svg",
          "startYear": 1990,
          "endYear": 2026,
          "regimeName": "Republic of Latvia",
          "shortName": "Latvia",
          "governmentType": "Republic",
          "capital": "Riga",
          "aspectRatio": "2:1",
          "colors": [
            "#9E3039",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Latvia.svg",
          "svgUrl": "assets/flags/lv_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Latvia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Latvia.svg",
          "symbolism": "Carmine-white-carmine 2:1:2 national banner.",
          "whyChanged": "Restored in February 1990 during Baltic independence.",
          "layout": {
            "type": "h3",
            "colors": [
              "#9E3039",
              "#FFFFFF",
              "#9E3039"
            ],
            "ratios": [
              2,
              1,
              2
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LTU",
      "name": "Lithuania",
      "region": "Eastern",
      "defaultCapital": "Vilnius",
      "flags": [
        {
          "id": "ltu_vytis_500",
          "flagFile": "lt_1400.svg",
          "startYear": 500,
          "endYear": 1917,
          "regimeName": "Grand Duchy of Lithuania (Vytis)",
          "shortName": "Grand Duchy of Lithuania",
          "governmentType": "Monarchy",
          "capital": "Vilnius",
          "aspectRatio": "3:2",
          "colors": [
            "#A61C1C",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Lithuania_(state).svg",
          "svgUrl": "assets/flags/lt_1400.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/Flag_of_Lithuania_(state).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Lithuania_(state).svg",
          "symbolism": "Crimson banner with charging silver Vytis knight.",
          "whyChanged": "Carried from the Baltic to the Black Sea under Vytautas.",
          "layout": {
            "type": "solid",
            "colors": [
              "#A61C1C"
            ],
            "ratios": null,
            "bg": "#A61C1C",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ltu_republic_1918",
          "flagFile": "lt_1918.svg",
          "startYear": 1918,
          "endYear": 1939,
          "regimeName": "First Republic of Lithuania",
          "shortName": "Lithuania",
          "governmentType": "Republic",
          "capital": "Kaunas / Vilnius",
          "aspectRatio": "5:3",
          "colors": [
            "#FDB913",
            "#006A44",
            "#C1272D"
          ],
          "commonsFile": "Flag_of_Lithuania.svg",
          "svgUrl": "assets/flags/lt_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Lithuania.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Lithuania.svg",
          "symbolism": "Yellow (sun), green (forests), and red (courage).",
          "whyChanged": "Adopted in 1918 upon Lithuanian independence.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FDB913",
              "#006A44",
              "#C1272D"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ltu_ssr_1940",
          "flagFile": "lt_1953.svg",
          "startYear": 1940,
          "endYear": 1989,
          "regimeName": "Lithuanian Soviet Socialist Republic",
          "shortName": "Lithuanian SSR",
          "governmentType": "Socialist",
          "capital": "Vilnius",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#FFFFFF",
            "#007A33"
          ],
          "commonsFile": "Flag_of_the_Lithuanian_Soviet_Socialist_Republic_(1953–1988).svg",
          "svgUrl": "assets/flags/lt_1953.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/88/Flag_of_the_Lithuanian_Soviet_Socialist_Republic_(1953%E2%80%931988).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Lithuanian_Soviet_Socialist_Republic_(1953%E2%80%931988).svg",
          "symbolism": "Soviet red with white and emerald green lower stripes.",
          "whyChanged": "Used during Soviet incorporation until 1988–1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#FFFFFF",
              "#007A33"
            ],
            "ratios": [
              4,
              0.5,
              1.5
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ltu_modern_1990",
          "flagFile": "lt_1990.svg",
          "startYear": 1990,
          "endYear": 2026,
          "regimeName": "Republic of Lithuania",
          "shortName": "Lithuania",
          "governmentType": "Republic",
          "capital": "Vilnius",
          "aspectRatio": "5:3",
          "colors": [
            "#FDB913",
            "#006A44",
            "#C1272D"
          ],
          "commonsFile": "Flag_of_Lithuania.svg",
          "svgUrl": "assets/flags/lt_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Lithuania.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Lithuania.svg",
          "symbolism": "Restored 1918 yellow-green-red tricolour.",
          "whyChanged": "First Soviet republic to restore independence in March 1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FDB913",
              "#006A44",
              "#C1272D"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "TEU",
      "name": "Teutonic / Livonian Order",
      "region": "Northern",
      "defaultCapital": "Marienburg / Riga",
      "flags": [
        {
          "id": "teu_cross_500",
          "flagFile": "teu_1226.svg",
          "startYear": 500,
          "endYear": 1561,
          "regimeName": "State of the Teutonic Order & Terra Mariana",
          "shortName": "Teutonic Order",
          "governmentType": "Monastic State",
          "capital": "Marienburg",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#111111"
          ],
          "commonsFile": "Flag_of_the_Teutonic_Order.svg",
          "svgUrl": "assets/flags/teu_1226.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Flag_of_the_Teutonic_Order.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Teutonic_Order.svg",
          "symbolism": "Black cross on silver-white banner of the Teutonic Knights.",
          "whyChanged": "Ruled Prussia and Baltic Livonia until secularized in 1525–1561.",
          "layout": {
            "type": "cross",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#111111",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "RUS",
      "name": "Russia / USSR",
      "region": "Eastern",
      "defaultCapital": "Moscow",
      "flags": [
        {
          "id": "rus_muscovy_500",
          "flagFile": "ru_1693.svg",
          "startYear": 500,
          "endYear": 1692,
          "regimeName": "Kievan Rus & Tsardom of Muscovy",
          "shortName": "Muscovy",
          "governmentType": "Tsardom",
          "capital": "Kyiv / Moscow",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_the_Tzar_of_Muscovia.svg",
          "svgUrl": "assets/flags/ru_1693.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_the_Tzar_of_Muscovia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Tzar_of_Muscovia.svg",
          "symbolism": "White-blue-red standard with golden double-headed eagle.",
          "whyChanged": "Early Russian principalities and Tsars adopted imperial eagle heraldry.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0039A6",
              "#D52B1E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_empire_1693",
          "flagFile": "ru_1696.svg",
          "startYear": 1693,
          "endYear": 1857,
          "regimeName": "Tsardom & Russian Empire (Petrine Tricolour)",
          "shortName": "Russian Empire",
          "governmentType": "Empire",
          "capital": "Saint Petersburg",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Russia.svg",
          "svgUrl": "assets/flags/ru_1696.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
          "symbolism": "Petrine white, blue, and red naval/national tricolour.",
          "whyChanged": "Designed by Peter the Great for Russia’s fleet and empire.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0039A6",
              "#D52B1E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_romanov_1858",
          "flagFile": "ru_1858.svg",
          "startYear": 1858,
          "endYear": 1882,
          "regimeName": "Russian Empire (Romanov Black-Gold-White)",
          "shortName": "Russian Empire",
          "governmentType": "Empire",
          "capital": "Saint Petersburg",
          "aspectRatio": "3:2",
          "colors": [
            "#111111",
            "#FCD116",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Russia_(1858–1896).svg",
          "svgUrl": "assets/flags/ru_1858.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/64/Flag_of_Russia_(1858%E2%80%931896).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia_(1858%E2%80%931896).svg",
          "symbolism": "Dynastic heraldic black, yellow, and white decreed by Alexander II.",
          "whyChanged": "Official state flag 1858–1883 before Petrine tricolour was restored.",
          "layout": {
            "type": "h3",
            "colors": [
              "#111111",
              "#FCD116",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_imperial_1883",
          "flagFile": "ru_1883.svg",
          "startYear": 1883,
          "endYear": 1917,
          "regimeName": "Late Russian Empire",
          "shortName": "Russian Empire",
          "governmentType": "Empire",
          "capital": "Saint Petersburg",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Russia.svg",
          "svgUrl": "assets/flags/ru_1883.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
          "symbolism": "Restored Petrine white-blue-red tricolour.",
          "whyChanged": "Reinstated for Alexander III’s coronation until 1917 Revolution.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0039A6",
              "#D52B1E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_rsfsr_1918",
          "flagFile": "ru_1922.svg",
          "startYear": 1918,
          "endYear": 1953,
          "regimeName": "Russian SFSR (1918 Cyrillic Banner)",
          "shortName": "Russian SFSR (1918–53)",
          "governmentType": "Socialist",
          "capital": "Moscow",
          "aspectRatio": "2:1",
          "colors": [
            "#CD0000",
            "#FFD700"
          ],
          "commonsFile": "Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918–1925).svg",
          "svgUrl": "assets/flags/ru_1922.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918%E2%80%931925).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1918%E2%80%931925).svg",
          "symbolism": "Crimson revolutionary flag with a gold-bordered upper hoist canton bearing stylized gold Cyrillic \"РСФСР\".",
          "whyChanged": "Adopted in 1918 by the All-Russian Congress of Soviets and retained through early Soviet statehood.",
          "layout": {
            "type": "solid",
            "colors": [
              "#CD0000"
            ],
            "ratios": null,
            "bg": "#CD0000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_rsfsr_1954",
          "flagFile": "ru_1954.svg",
          "startYear": 1954,
          "endYear": 1991,
          "regimeName": "Russian SFSR (1954–1991 Blue-Stripe Banner)",
          "shortName": "Russian SFSR (1954–91)",
          "governmentType": "Socialist",
          "capital": "Moscow",
          "aspectRatio": "2:1",
          "colors": [
            "#CD0000",
            "#0072CE",
            "#FFD700"
          ],
          "commonsFile": "Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1954–1991).svg",
          "svgUrl": "assets/flags/ru_1954.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1954%E2%80%931991).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Russian_Soviet_Federative_Socialist_Republic_(1954%E2%80%931991).svg",
          "symbolism": "Soviet red field with light-blue vertical hoist stripe, hammer, sickle, and star.",
          "whyChanged": "Introduced in 1954 to differentiate Russia from the all-red USSR state flag until 1991.",
          "layout": {
            "type": "v2",
            "colors": [
              "#0072CE",
              "#CD0000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rus_modern_1992",
          "flagFile": "ru_1991.svg",
          "startYear": 1992,
          "endYear": 2026,
          "regimeName": "Russian Federation",
          "shortName": "Russia",
          "governmentType": "Federation",
          "capital": "Moscow",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#0039A6",
            "#D52B1E"
          ],
          "commonsFile": "Flag_of_Russia.svg",
          "svgUrl": "assets/flags/ru_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Russia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
          "symbolism": "White, blue, and red tricolour restored.",
          "whyChanged": "Raised over the Kremlin upon USSR dissolution in December 1991.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0039A6",
              "#D52B1E"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SUN",
      "name": "Soviet Union (USSR)",
      "region": "Eastern",
      "defaultCapital": "Moscow",
      "flags": [
        {
          "id": "sun_ussr_1922",
          "flagFile": "su.svg",
          "startYear": 1922,
          "endYear": 1991,
          "regimeName": "Union of Soviet Socialist Republics (USSR)",
          "shortName": "Soviet Union (USSR)",
          "governmentType": "Socialist",
          "capital": "Moscow",
          "aspectRatio": "2:1",
          "colors": [
            "#CD0000",
            "#FFD700"
          ],
          "commonsFile": "Flag_of_the_Soviet_Union.svg",
          "svgUrl": "assets/flags/su.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Flag_of_the_Soviet_Union.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Soviet_Union.svg",
          "symbolism": "Red banner of proletarian revolution with golden Hammer, Sickle, and gold-fimbriated Red Star.",
          "whyChanged": "Federal union flag flown across all 15 Soviet republics from 1922 until December 1991.",
          "layout": {
            "type": "solid",
            "colors": [
              "#CD0000"
            ],
            "ratios": null,
            "bg": "#CD0000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "UKR",
      "name": "Ukraine",
      "region": "Eastern",
      "defaultCapital": "Kyiv",
      "flags": [
        {
          "id": "ukr_early_500",
          "flagFile": "ua_1918.svg",
          "startYear": 500,
          "endYear": 1921,
          "regimeName": "Kievan Rus, Cossack Hetmanate & UNR",
          "shortName": "Ukraine / Rus",
          "governmentType": "Principality / Republic",
          "capital": "Kyiv",
          "aspectRatio": "3:2",
          "colors": [
            "#0057B7",
            "#FFD700"
          ],
          "commonsFile": "Flag_of_Ukraine.svg",
          "svgUrl": "assets/flags/ua_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Ukraine.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Ukraine.svg",
          "symbolism": "Azure blue sky over golden wheat fields.",
          "whyChanged": "Carried from Galician-Ruthenian heraldry through the 1917–1921 UNR.",
          "layout": {
            "type": "h2",
            "colors": [
              "#0057B7",
              "#FFD700"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ukr_ssr_1922",
          "flagFile": "ua_1949.svg",
          "startYear": 1922,
          "endYear": 1991,
          "regimeName": "Ukrainian Soviet Socialist Republic",
          "shortName": "Ukrainian SSR",
          "governmentType": "Socialist",
          "capital": "Kharkiv / Kyiv",
          "aspectRatio": "2:1",
          "colors": [
            "#CD0000",
            "#0066CC"
          ],
          "commonsFile": "Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1949–1991).svg",
          "svgUrl": "assets/flags/ua_1949.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1949%E2%80%931991).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ukrainian_Soviet_Socialist_Republic_(1949%E2%80%931991).svg",
          "symbolism": "Soviet red over azure blue lower band.",
          "whyChanged": "Adopted in 1949 as the Ukrainian SSR UN flag.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CD0000",
              "#CD0000",
              "#0066CC"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ukr_modern_1992",
          "flagFile": "ua_1992.svg",
          "startYear": 1992,
          "endYear": 2026,
          "regimeName": "Ukraine",
          "shortName": "Ukraine",
          "governmentType": "Republic",
          "capital": "Kyiv",
          "aspectRatio": "3:2",
          "colors": [
            "#0057B7",
            "#FFD700"
          ],
          "commonsFile": "Flag_of_Ukraine.svg",
          "svgUrl": "assets/flags/ua_1992.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Ukraine.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Ukraine.svg",
          "symbolism": "Blue-over-yellow national bicolour.",
          "whyChanged": "Restored by the Verkhovna Rada in January 1992.",
          "layout": {
            "type": "h2",
            "colors": [
              "#0057B7",
              "#FFD700"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "BLR",
      "name": "Belarus",
      "region": "Eastern",
      "defaultCapital": "Minsk",
      "flags": [
        {
          "id": "blr_bnr_500",
          "flagFile": "by_1918.svg",
          "startYear": 500,
          "endYear": 1921,
          "regimeName": "Polotsk & Belarusian People’s Republic",
          "shortName": "Belarus (1918)",
          "governmentType": "Principality / Republic",
          "capital": "Minsk",
          "aspectRatio": "2:1",
          "colors": [
            "#FFFFFF",
            "#D22730"
          ],
          "commonsFile": "Flag_of_Belarus_(1918,_1991–1995).svg",
          "svgUrl": "assets/flags/by_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/Flag_of_Belarus_(1918,_1991%E2%80%931995).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Belarus_(1918%2C_1991%E2%80%931995).svg",
          "symbolism": "White-red-white triband from the silver Pahonia on crimson.",
          "whyChanged": "Adopted in 1918 by the Belarusian People’s Republic.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#D22730",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "blr_bssr_1922",
          "flagFile": "by_1951.svg",
          "startYear": 1922,
          "endYear": 1991,
          "regimeName": "Byelorussian Soviet Socialist Republic",
          "shortName": "Byelorussian SSR",
          "governmentType": "Socialist",
          "capital": "Minsk",
          "aspectRatio": "2:1",
          "colors": [
            "#C8313E",
            "#4AA657"
          ],
          "commonsFile": "Flag_of_the_Byelorussian_Soviet_Socialist_Republic.svg",
          "svgUrl": "assets/flags/by_1951.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Flag_of_the_Byelorussian_Soviet_Socialist_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Byelorussian_Soviet_Socialist_Republic.svg",
          "symbolism": "Soviet red and green with folk Rushnik ornament.",
          "whyChanged": "Adopted in 1951 for the BSSR.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C8313E",
              "#C8313E",
              "#4AA657"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "blr_1992",
          "flagFile": "by_1991.svg",
          "startYear": 1992,
          "endYear": 1994,
          "regimeName": "Republic of Belarus (1991–1995)",
          "shortName": "Belarus (1991–95)",
          "governmentType": "Republic",
          "capital": "Minsk",
          "aspectRatio": "2:1",
          "colors": [
            "#FFFFFF",
            "#D22730"
          ],
          "commonsFile": "Flag_of_Belarus_(1918,_1991–1995).svg",
          "svgUrl": "assets/flags/by_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/Flag_of_Belarus_(1918,_1991%E2%80%931995).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Belarus_(1918%2C_1991%E2%80%931995).svg",
          "symbolism": "Restored 1918 white-red-white flag.",
          "whyChanged": "Reinstated upon 1991 independence until 1995.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#D22730",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "blr_modern_1995",
          "flagFile": "by_1995.svg",
          "startYear": 1995,
          "endYear": 2026,
          "regimeName": "Republic of Belarus",
          "shortName": "Belarus",
          "governmentType": "Republic",
          "capital": "Minsk",
          "aspectRatio": "2:1",
          "colors": [
            "#C8313E",
            "#4AA657",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Belarus.svg",
          "svgUrl": "assets/flags/by_1995.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/85/Flag_of_Belarus.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Belarus.svg",
          "symbolism": "Red and green with traditional Rushnik pattern at hoist.",
          "whyChanged": "Adopted by May 1995 referendum.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C8313E",
              "#C8313E",
              "#4AA657"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "MDA",
      "name": "Moldova / Principality of Moldavia",
      "region": "Eastern",
      "defaultCapital": "Chișinău / Iași",
      "flags": [
        {
          "id": "mda_moldavia_500",
          "flagFile": "md_1500.svg",
          "startYear": 500,
          "endYear": 1923,
          "regimeName": "Principality of Moldavia (Aurochs Banner)",
          "shortName": "Moldavia",
          "governmentType": "Principality",
          "capital": "Suceava / Iași",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FCD116",
            "#0038A8"
          ],
          "commonsFile": "Flag_of_Moldavia.svg",
          "svgUrl": "assets/flags/md_1500.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/59/Flag_of_Moldavia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Moldavia.svg",
          "symbolism": "Crimson/blue banner bearing the golden Aurochs head of Stephen the Great.",
          "whyChanged": "Ruled Moldavia until union with Wallachia and Russian Bessarabia.",
          "layout": {
            "type": "solid",
            "colors": [
              "#B91C1C"
            ],
            "ratios": null,
            "bg": "#B91C1C",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mda_ssr_1924",
          "flagFile": "md_1952.svg",
          "startYear": 1924,
          "endYear": 1989,
          "regimeName": "Moldavian Soviet Socialist Republic",
          "shortName": "Moldavian SSR",
          "governmentType": "Socialist",
          "capital": "Chișinău",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#007A33"
          ],
          "commonsFile": "Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg",
          "svgUrl": "assets/flags/md_1952.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/8/89/Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Moldavian_Soviet_Socialist_Republic.svg",
          "symbolism": "Soviet red bisected by a horizontal green stripe.",
          "whyChanged": "Used across Moldavian ASSR/SSR until 1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#007A33",
              "#CC0000"
            ],
            "ratios": [
              2,
              1,
              2
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mda_modern_1990",
          "flagFile": "md_1990.svg",
          "startYear": 1990,
          "endYear": 2026,
          "regimeName": "Republic of Moldova",
          "shortName": "Moldova",
          "governmentType": "Republic",
          "capital": "Chișinău",
          "aspectRatio": "2:1",
          "colors": [
            "#0046AE",
            "#FFD200",
            "#CC092F"
          ],
          "commonsFile": "Flag_of_Moldova.svg",
          "svgUrl": "assets/flags/md_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_Moldova.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Moldova.svg",
          "symbolism": "Blue, yellow, and red tricolour charged with the Aurochs and Eagle arms.",
          "whyChanged": "Adopted in April 1990 during independence from the USSR.",
          "layout": {
            "type": "v3",
            "colors": [
              "#0046AE",
              "#FFD200",
              "#CC092F"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ROU",
      "name": "Romania",
      "region": "Eastern",
      "defaultCapital": "Bucharest",
      "flags": [
        {
          "id": "rou_kingdom_500",
          "flagFile": "ro_1867.svg",
          "startYear": 500,
          "endYear": 1947,
          "regimeName": "Danubian Principalities & Kingdom of Romania",
          "shortName": "Romania (Kingdom)",
          "governmentType": "Monarchy",
          "capital": "Bucharest",
          "aspectRatio": "3:2",
          "colors": [
            "#002B7F",
            "#FCD116",
            "#CE1126"
          ],
          "commonsFile": "Flag_of_Romania.svg",
          "svgUrl": "assets/flags/ro_1867.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/73/Flag_of_Romania.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Romania.svg",
          "symbolism": "Blue, yellow, and red vertical tricolour uniting Wallachia and Moldavia.",
          "whyChanged": "Formalized in 1867 after the 1859 union.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002B7F",
              "#FCD116",
              "#CE1126"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rou_socialist_1948",
          "flagFile": "ro_1965.svg",
          "startYear": 1948,
          "endYear": 1989,
          "regimeName": "Socialist Republic of Romania",
          "shortName": "Socialist Romania",
          "governmentType": "Socialist",
          "capital": "Bucharest",
          "aspectRatio": "3:2",
          "colors": [
            "#002B7F",
            "#FCD116",
            "#CE1126"
          ],
          "commonsFile": "Flag_of_Romania_(1965–1989).svg",
          "svgUrl": "assets/flags/ro_1965.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_Romania_(1965%E2%80%931989).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Romania_(1965%E2%80%931989).svg",
          "symbolism": "Tricolour defaced with the Communist wheat-and-mountain emblem.",
          "whyChanged": "Imposed after abolishing the monarchy in 1947 until December 1989.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002B7F",
              "#FCD116",
              "#CE1126"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "rou_modern_1990",
          "flagFile": "ro_1990.svg",
          "startYear": 1990,
          "endYear": 2026,
          "regimeName": "Romania",
          "shortName": "Romania",
          "governmentType": "Republic",
          "capital": "Bucharest",
          "aspectRatio": "3:2",
          "colors": [
            "#002B7F",
            "#FCD116",
            "#CE1126"
          ],
          "commonsFile": "Flag_of_Romania.svg",
          "svgUrl": "assets/flags/ro_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/73/Flag_of_Romania.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Romania.svg",
          "symbolism": "Unadorned blue, yellow, and red tricolour.",
          "whyChanged": "Restored when 1989 revolutionaries cut the Communist crest from the center.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002B7F",
              "#FCD116",
              "#CE1126"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "BGR",
      "name": "Bulgaria",
      "region": "Eastern",
      "defaultCapital": "Sofia",
      "flags": [
        {
          "id": "bgr_kingdom_500",
          "flagFile": "bg_1879.svg",
          "startYear": 500,
          "endYear": 1945,
          "regimeName": "Bulgarian Empires & Tsardom of Bulgaria",
          "shortName": "Bulgaria",
          "governmentType": "Monarchy",
          "capital": "Tarnovo / Sofia",
          "aspectRatio": "5:3",
          "colors": [
            "#FFFFFF",
            "#00966E",
            "#D62612"
          ],
          "commonsFile": "Flag_of_Bulgaria.svg",
          "svgUrl": "assets/flags/bg_1879.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Bulgaria.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bulgaria.svg",
          "symbolism": "White, emerald green, and red Pan-Slavic tricolour.",
          "whyChanged": "Enshrined in the 1879 Tarnovo Constitution.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#00966E",
              "#D62612"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "bgr_socialist_1946",
          "flagFile": "bg_1971.svg",
          "startYear": 1946,
          "endYear": 1990,
          "regimeName": "People’s Republic of Bulgaria",
          "shortName": "People’s Rep. Bulgaria",
          "governmentType": "Socialist",
          "capital": "Sofia",
          "aspectRatio": "5:3",
          "colors": [
            "#FFFFFF",
            "#00966E",
            "#D62612"
          ],
          "commonsFile": "Flag_of_Bulgaria_(1971-1990).svg",
          "svgUrl": "assets/flags/bg_1971.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Bulgaria_(1971-1990).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bulgaria_(1971-1990).svg",
          "symbolism": "Tricolour with socialist lion-and-wheat emblem in upper hoist.",
          "whyChanged": "Used from 1946–1990 until democratic transition.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#00966E",
              "#D62612"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "bgr_modern_1991",
          "flagFile": "bg_1991.svg",
          "startYear": 1991,
          "endYear": 2026,
          "regimeName": "Republic of Bulgaria",
          "shortName": "Bulgaria",
          "governmentType": "Republic",
          "capital": "Sofia",
          "aspectRatio": "5:3",
          "colors": [
            "#FFFFFF",
            "#00966E",
            "#D62612"
          ],
          "commonsFile": "Flag_of_Bulgaria.svg",
          "svgUrl": "assets/flags/bg_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Bulgaria.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bulgaria.svg",
          "symbolism": "Clean white, green, and red tricolour.",
          "whyChanged": "Removed the socialist crest in November 1990.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#00966E",
              "#D62612"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SRB",
      "name": "Serbia / Yugoslavia",
      "region": "Eastern",
      "defaultCapital": "Belgrade",
      "flags": [
        {
          "id": "srb_kingdom_500",
          "flagFile": "rs_1882.svg",
          "startYear": 500,
          "endYear": 1917,
          "regimeName": "Serbian Empire & Kingdom of Serbia",
          "shortName": "Kingdom of Serbia",
          "governmentType": "Monarchy",
          "capital": "Belgrade",
          "aspectRatio": "3:2",
          "colors": [
            "#C6363C",
            "#0C4076",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Serbia_(1882–1918).svg",
          "svgUrl": "assets/flags/rs_1882.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Flag_of_Serbia_(1882%E2%80%931918).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Serbia_(1882%E2%80%931918).svg",
          "symbolism": "Red-blue-white Serbian tricolour with crowned white double eagle.",
          "whyChanged": "Adopted as Serbia gained full sovereignty in the 19th century.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C6363C",
              "#0C4076",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.33
          }
        },
        {
          "id": "srb_yugo_royal_1918",
          "flagFile": "yu_1918.svg",
          "startYear": 1918,
          "endYear": 1944,
          "regimeName": "Kingdom of Yugoslavia",
          "shortName": "Kingdom of Yugoslavia",
          "governmentType": "Monarchy",
          "capital": "Belgrade",
          "aspectRatio": "3:2",
          "colors": [
            "#003893",
            "#FFFFFF",
            "#DD0000"
          ],
          "commonsFile": "Flag_of_Yugoslavia_(1918–1941).svg",
          "svgUrl": "assets/flags/yu_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Flag_of_Yugoslavia_(1918%E2%80%931941).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Yugoslavia_(1918%E2%80%931941).svg",
          "symbolism": "Blue, white, and red South Slavic tricolour.",
          "whyChanged": "Created after WWI uniting Serbs, Croats, and Slovenes.",
          "layout": {
            "type": "h3",
            "colors": [
              "#003893",
              "#FFFFFF",
              "#DD0000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "srb_yugo_sfr_1945",
          "flagFile": "yu_1946.svg",
          "startYear": 1945,
          "endYear": 2005,
          "regimeName": "SFR Yugoslavia",
          "shortName": "Yugoslavia (SFRY)",
          "governmentType": "Socialist",
          "capital": "Belgrade",
          "aspectRatio": "2:1",
          "colors": [
            "#003893",
            "#FFFFFF",
            "#DD0000"
          ],
          "commonsFile": "Flag_of_Yugoslavia_(1946-1992).svg",
          "svgUrl": "assets/flags/yu_1946.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Flag_of_Yugoslavia_(1946-1992).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Yugoslavia_(1946-1992).svg",
          "symbolism": "Yugoslav tricolour centered with gold-bordered Red Star.",
          "whyChanged": "Flown under Tito and SFRY until breakup.",
          "layout": {
            "type": "h3",
            "colors": [
              "#003893",
              "#FFFFFF",
              "#DD0000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "srb_modern_2006",
          "flagFile": "rs_2006.svg",
          "startYear": 2006,
          "endYear": 2026,
          "regimeName": "Republic of Serbia",
          "shortName": "Serbia",
          "governmentType": "Republic",
          "capital": "Belgrade",
          "aspectRatio": "3:2",
          "colors": [
            "#C6363C",
            "#0C4076",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Serbia.svg",
          "svgUrl": "assets/flags/rs_2006.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Flag_of_Serbia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Serbia.svg",
          "symbolism": "Red-blue-white tricolour with Nemanjić crowned eagle.",
          "whyChanged": "Adopted in 2004–2006 following dissolution of Serbia & Montenegro.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C6363C",
              "#0C4076",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.36
          }
        }
      ]
    },
    {
      "code": "MNE",
      "name": "Montenegro",
      "region": "Eastern",
      "defaultCapital": "Cetinje / Podgorica",
      "flags": [
        {
          "id": "mne_principality_500",
          "flagFile": "me_1905.svg",
          "startYear": 500,
          "endYear": 1917,
          "regimeName": "Prince-Bishopric & Kingdom of Montenegro (Alaj-Barjak)",
          "shortName": "Montenegro (Kingdom)",
          "governmentType": "Monarchy",
          "capital": "Cetinje",
          "aspectRatio": "3:2",
          "colors": [
            "#C40308",
            "#0038A8",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Kingdom_of_Montenegro_(1905–1918).svg",
          "svgUrl": "assets/flags/me_1905.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Flag_of_the_Kingdom_of_Montenegro_(1905%E2%80%931918).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Kingdom_of_Montenegro_(1905%E2%80%931918).svg",
          "symbolism": "Red-blue-white tricolour with golden Montenegrin double eagle.",
          "whyChanged": "Flown during Montenegrin independence until 1918 union.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C40308",
              "#0038A8",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mne_yugo_1918",
          "flagFile": "me_1946.svg",
          "startYear": 1918,
          "endYear": 2003,
          "regimeName": "Montenegro within Yugoslavia",
          "shortName": "SR Montenegro",
          "governmentType": "Socialist / Federal",
          "capital": "Titograd / Podgorica",
          "aspectRatio": "2:1",
          "colors": [
            "#C40308",
            "#0038A8",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_SR_Montenegro.svg",
          "svgUrl": "assets/flags/me_1946.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Flag_of_SR_Montenegro.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_SR_Montenegro.svg",
          "symbolism": "Montenegrin tricolour with Yugoslav Red Star.",
          "whyChanged": "Part of Kingdom and Socialist Yugoslavia until 2004.",
          "layout": {
            "type": "h3",
            "colors": [
              "#C40308",
              "#0038A8",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mne_modern_2004",
          "flagFile": "me_2004.svg",
          "startYear": 2004,
          "endYear": 2026,
          "regimeName": "Montenegro",
          "shortName": "Montenegro",
          "governmentType": "Republic",
          "capital": "Podgorica",
          "aspectRatio": "2:1",
          "colors": [
            "#C40308",
            "#D4AF37"
          ],
          "commonsFile": "Flag_of_Montenegro.svg",
          "svgUrl": "assets/flags/me_2004.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/6/64/Flag_of_Montenegro.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Montenegro.svg",
          "symbolism": "Crimson banner bordered in gold bearing the Petrovic-Njegoš golden eagle.",
          "whyChanged": "Adopted in 2004 ahead of 2006 independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C40308"
            ],
            "ratios": null,
            "bg": "#C40308",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "BIH",
      "name": "Bosnia and Herzegovina",
      "region": "Eastern",
      "defaultCapital": "Sarajevo",
      "flags": [
        {
          "id": "bih_kingdom_500",
          "flagFile": "ba_1992.svg",
          "startYear": 500,
          "endYear": 1997,
          "regimeName": "Medieval Bosnia & 1992–1998 Lily Banner",
          "shortName": "Bosnia (Lilies)",
          "governmentType": "Monarchy / Republic",
          "capital": "Bobovac / Sarajevo",
          "aspectRatio": "2:1",
          "colors": [
            "#FFFFFF",
            "#0038A8",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_Bosnia_and_Herzegovina_(1992–1998).svg",
          "svgUrl": "assets/flags/ba_1992.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_Bosnia_and_Herzegovina_(1992%E2%80%931998).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bosnia_and_Herzegovina_(1992%E2%80%931998).svg",
          "symbolism": "White field with golden-lilied Kotromanić shield.",
          "whyChanged": "Inspired by King Tvrtko I’s medieval Bosnian coat of arms.",
          "layout": {
            "type": "solid",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "bih_modern_1998",
          "flagFile": "ba_1998.svg",
          "startYear": 1998,
          "endYear": 2026,
          "regimeName": "Bosnia and Herzegovina",
          "shortName": "Bosnia & Herz.",
          "governmentType": "Republic",
          "capital": "Sarajevo",
          "aspectRatio": "2:1",
          "colors": [
            "#002395",
            "#FECB00",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Bosnia_and_Herzegovina.svg",
          "svgUrl": "assets/flags/ba_1998.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Flag_of_Bosnia_and_Herzegovina.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Bosnia_and_Herzegovina.svg",
          "symbolism": "Royal blue with gold triangle (three peoples) and white stars.",
          "whyChanged": "Adopted in 1998 as a neutral European civic design.",
          "layout": {
            "type": "v2",
            "colors": [
              "#002395",
              "#FECB00"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "HRV",
      "name": "Croatia",
      "region": "Eastern",
      "defaultCapital": "Zagreb",
      "flags": [
        {
          "id": "hrv_kingdom_500",
          "flagFile": "hr_1848.svg",
          "startYear": 500,
          "endYear": 1990,
          "regimeName": "Kingdom of Croatia-Slavonia & SR Croatia",
          "shortName": "Croatia (Early)",
          "governmentType": "Monarchy / Autonomy",
          "capital": "Zagreb",
          "aspectRatio": "2:1",
          "colors": [
            "#FF0000",
            "#FFFFFF",
            "#171796"
          ],
          "commonsFile": "Flag_of_Croatia-Slavonia.svg",
          "svgUrl": "assets/flags/hr_1848.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/39/Flag_of_Croatia-Slavonia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Croatia-Slavonia.svg",
          "symbolism": "Red-white-blue tricolour hoisted by Ban Jelačić in 1848.",
          "whyChanged": "Combined Croatian and Slavonian/Dalmatian heraldic colors.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FF0000",
              "#FFFFFF",
              "#171796"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "hrv_modern_1991",
          "flagFile": "hr_1991.svg",
          "startYear": 1991,
          "endYear": 2026,
          "regimeName": "Republic of Croatia",
          "shortName": "Croatia",
          "governmentType": "Republic",
          "capital": "Zagreb",
          "aspectRatio": "2:1",
          "colors": [
            "#FF0000",
            "#FFFFFF",
            "#171796"
          ],
          "commonsFile": "Flag_of_Croatia.svg",
          "svgUrl": "assets/flags/hr_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Flag_of_Croatia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Croatia.svg",
          "symbolism": "1848 tricolour crowned by the Šahovnica checkerboard and five historic shields.",
          "whyChanged": "Adopted upon independence from Yugoslavia in 1990–91.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FF0000",
              "#FFFFFF",
              "#171796"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SVN",
      "name": "Slovenia",
      "region": "Central",
      "defaultCapital": "Ljubljana",
      "flags": [
        {
          "id": "svn_carniola_500",
          "flagFile": "si_1848.svg",
          "startYear": 500,
          "endYear": 1990,
          "regimeName": "Duchy of Carniola & SR Slovenia",
          "shortName": "Carniola / Slovenia",
          "governmentType": "Duchy / Federal",
          "capital": "Ljubljana",
          "aspectRatio": "2:1",
          "colors": [
            "#FFFFFF",
            "#005DA4",
            "#ED1C24"
          ],
          "commonsFile": "Flag_of_Krain.svg",
          "svgUrl": "assets/flags/si_1848.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Flag_of_Krain.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Krain.svg",
          "symbolism": "White, blue, and red Carniolan tricolour adopted in 1848.",
          "whyChanged": "Derived from Carniola’s medieval eagle arms.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#005DA4",
              "#ED1C24"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "svn_modern_1991",
          "flagFile": "si_1991.svg",
          "startYear": 1991,
          "endYear": 2026,
          "regimeName": "Republic of Slovenia",
          "shortName": "Slovenia",
          "governmentType": "Republic",
          "capital": "Ljubljana",
          "aspectRatio": "2:1",
          "colors": [
            "#FFFFFF",
            "#005DA4",
            "#ED1C24"
          ],
          "commonsFile": "Flag_of_Slovenia.svg",
          "svgUrl": "assets/flags/si_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Flag_of_Slovenia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Slovenia.svg",
          "symbolism": "1848 tricolour bearing Mount Triglav and the Counts of Celje stars.",
          "whyChanged": "Adopted upon independence in June 1991.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#005DA4",
              "#ED1C24"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ALB",
      "name": "Albania",
      "region": "Eastern",
      "defaultCapital": "Tirana",
      "flags": [
        {
          "id": "alb_skanderbeg_500",
          "flagFile": "al_1912.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Principality of Arbanon, Skanderbeg & Modern Albania",
          "shortName": "Albania",
          "governmentType": "Principality / Republic",
          "capital": "Krujë / Tirana",
          "aspectRatio": "7:5",
          "colors": [
            "#E41E20",
            "#000000"
          ],
          "commonsFile": "Flag_of_Albania.svg",
          "svgUrl": "assets/flags/al_1912.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Flag_of_Albania.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Albania.svg",
          "symbolism": "Black double-headed eagle of Kastrioti on crimson red.",
          "whyChanged": "Carried by Skanderbeg in 1443 and raised in Vlorë on 1912 independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#E41E20"
            ],
            "ratios": null,
            "bg": "#E41E20",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "MKD",
      "name": "North Macedonia",
      "region": "Eastern",
      "defaultCapital": "Skopje",
      "flags": [
        {
          "id": "mkd_krusevo_500",
          "flagFile": "mk_1946.svg",
          "startYear": 500,
          "endYear": 1994,
          "regimeName": "SR Macedonia & Early Independent Flag",
          "shortName": "Macedonia (Early)",
          "governmentType": "Socialist / Republic",
          "capital": "Skopje",
          "aspectRatio": "2:1",
          "colors": [
            "#D20000",
            "#FFE600"
          ],
          "commonsFile": "Flag_of_North_Macedonia_(1992–1995).svg",
          "svgUrl": "assets/flags/mk_1946.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Flag_of_North_Macedonia_(1992%E2%80%931995).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_North_Macedonia_(1992%E2%80%931995).svg",
          "symbolism": "Golden sun on crimson field.",
          "whyChanged": "Evolved from the 1903 Kruševo and 1946 republic banners.",
          "layout": {
            "type": "solid",
            "colors": [
              "#D20000"
            ],
            "ratios": null,
            "bg": "#D20000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mkd_modern_1995",
          "flagFile": "mk_1995.svg",
          "startYear": 1995,
          "endYear": 2026,
          "regimeName": "Republic of North Macedonia",
          "shortName": "North Macedonia",
          "governmentType": "Republic",
          "capital": "Skopje",
          "aspectRatio": "2:1",
          "colors": [
            "#D20000",
            "#FFE600"
          ],
          "commonsFile": "Flag_of_North_Macedonia.svg",
          "svgUrl": "assets/flags/mk_1995.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/79/Flag_of_North_Macedonia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_North_Macedonia.svg",
          "symbolism": "Eight-rayed golden Sun of Liberty radiating across crimson.",
          "whyChanged": "Adopted in 1995 replacing the 1992 Vergina Sun.",
          "layout": {
            "type": "solid",
            "colors": [
              "#D20000"
            ],
            "ratios": null,
            "bg": "#D20000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "TUR",
      "name": "Byzantine / Ottoman Empire / Turkey",
      "region": "Eastern",
      "defaultCapital": "Constantinople / Ankara",
      "flags": [
        {
          "id": "tur_byzantine_500",
          "flagFile": "tr_1400.svg",
          "startYear": 500,
          "endYear": 1452,
          "regimeName": "Byzantine (Eastern Roman) Empire",
          "shortName": "Byzantine Empire",
          "governmentType": "Empire",
          "capital": "Constantinople",
          "aspectRatio": "3:2",
          "colors": [
            "#881337",
            "#FCD116"
          ],
          "commonsFile": "Palaiologos_dynasty_flag.svg",
          "svgUrl": "assets/flags/tr_1400.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Palaiologos_dynasty_flag.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Palaiologos_dynasty_flag.svg",
          "symbolism": "Golden Tetragrammic Cross flanked by four Betas.",
          "whyChanged": "Ruled Constantinople and Anatolia until 1453.",
          "layout": {
            "type": "cross",
            "colors": [
              "#881337"
            ],
            "ratios": null,
            "bg": "#881337",
            "cross": "#FCD116",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "tur_ottoman_1453",
          "flagFile": "tr_1844.svg",
          "startYear": 1453,
          "endYear": 1922,
          "regimeName": "Ottoman Empire (Sublime Porte)",
          "shortName": "Ottoman Empire",
          "governmentType": "Empire",
          "capital": "Constantinople",
          "aspectRatio": "3:2",
          "colors": [
            "#E30A17",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Ottoman_Empire.svg",
          "svgUrl": "assets/flags/tr_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Ottoman_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ottoman_Empire.svg",
          "symbolism": "White crescent and five-pointed star on Ottoman crimson.",
          "whyChanged": "Standardized under Sultan Abdülmecid I’s 1844 Tanzimat reforms.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "tur_modern_1923",
          "flagFile": "tr_1923.svg",
          "startYear": 1923,
          "endYear": 2026,
          "regimeName": "Republic of Turkey",
          "shortName": "Turkey",
          "governmentType": "Republic",
          "capital": "Ankara",
          "aspectRatio": "3:2",
          "colors": [
            "#E30A17",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Turkey.svg",
          "svgUrl": "assets/flags/tr_1923.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Turkey.svg",
          "symbolism": "Ay Yıldız (Crescent and Star) codified by 1936 Turkish Flag Law.",
          "whyChanged": "Proclaimed by Mustafa Kemal Atatürk’s Republic in 1923.",
          "layout": {
            "type": "solid",
            "colors": [
              "#E30A17"
            ],
            "ratios": null,
            "bg": "#E30A17",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "GLD",
      "name": "Golden Horde / Crimean Khanate",
      "region": "Eastern",
      "defaultCapital": "Sarai / Bakhchisarai",
      "flags": [
        {
          "id": "gld_horde_500",
          "flagFile": "gld_1240.svg",
          "startYear": 500,
          "endYear": 1783,
          "regimeName": "Golden Horde & Crimean Khanate (Tamga)",
          "shortName": "Golden Horde / Crimea",
          "governmentType": "Khanate",
          "capital": "Sarai / Bakhchisarai",
          "aspectRatio": "3:2",
          "colors": [
            "#FCD116",
            "#111111",
            "#0072CE"
          ],
          "commonsFile": "Golden_Horde_flag_1339.svg",
          "svgUrl": "assets/flags/gld_1240.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Golden_Horde_flag_1339.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Golden_Horde_flag_1339.svg",
          "symbolism": "Golden banner bearing the black Jochid Tamga / Crimean Tarak Tamga.",
          "whyChanged": "Dominated the Pontic-Caspian steppe from 1240 until Russian annexation in 1783.",
          "layout": {
            "type": "solid",
            "colors": [
              "#EAB308"
            ],
            "ratios": null,
            "bg": "#EAB308",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "GEO",
      "name": "Georgia",
      "region": "Eastern",
      "defaultCapital": "Tbilisi",
      "flags": [
        {
          "id": "geo_kingdom_500",
          "flagFile": "ge_1339.svg",
          "startYear": 500,
          "endYear": 1917,
          "regimeName": "Kingdom of Georgia (Five-Cross Banner)",
          "shortName": "Kingdom of Georgia",
          "governmentType": "Monarchy",
          "capital": "Kutaisi / Tbilisi",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#FF0000"
          ],
          "commonsFile": "Flag_of_the_Kingdom_of_Georgia.svg",
          "svgUrl": "assets/flags/ge_1339.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_the_Kingdom_of_Georgia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Kingdom_of_Georgia.svg",
          "symbolism": "Five crimson crosses on silver-white recorded on 14th-century portolan charts.",
          "whyChanged": "Medieval Georgian golden-age banner prior to Russian annexation.",
          "layout": {
            "type": "cross",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#FF0000",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "geo_rep_1918",
          "flagFile": "ge_1990.svg",
          "startYear": 1918,
          "endYear": 1921,
          "regimeName": "Democratic Republic of Georgia",
          "shortName": "Georgia (1918–21)",
          "governmentType": "Republic",
          "capital": "Tbilisi",
          "aspectRatio": "2:1",
          "colors": [
            "#8B0000",
            "#000000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Georgia_(1990–2004).svg",
          "svgUrl": "assets/flags/ge_1990.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Flag_of_Georgia_(1990%E2%80%932004).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Georgia_(1990%E2%80%932004).svg",
          "symbolism": "Wine-red banner with black and white stripes in the canton.",
          "whyChanged": "Adopted in 1918 upon Georgian independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#8B0000"
            ],
            "ratios": null,
            "bg": "#8B0000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "geo_ssr_1922",
          "flagFile": "ge_1951.svg",
          "startYear": 1922,
          "endYear": 1990,
          "regimeName": "Georgian Soviet Socialist Republic",
          "shortName": "Georgian SSR",
          "governmentType": "Socialist",
          "capital": "Tbilisi",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#0055A4"
          ],
          "commonsFile": "Flag_of_the_Georgian_Soviet_Socialist_Republic_(1951–1990).svg",
          "svgUrl": "assets/flags/ge_1951.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Flag_of_the_Georgian_Soviet_Socialist_Republic_(1951%E2%80%931990).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Georgian_Soviet_Socialist_Republic_(1951%E2%80%931990).svg",
          "symbolism": "Soviet red with blue sunburst canton and horizontal blue band.",
          "whyChanged": "Used during Soviet Georgia until 1990.",
          "layout": {
            "type": "solid",
            "colors": [
              "#CC0000"
            ],
            "ratios": null,
            "bg": "#CC0000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "geo_1991",
          "flagFile": "ge_1991.svg",
          "startYear": 1991,
          "endYear": 2003,
          "regimeName": "Republic of Georgia (Restored Wine-Red)",
          "shortName": "Georgia (1991–2003)",
          "governmentType": "Republic",
          "capital": "Tbilisi",
          "aspectRatio": "2:1",
          "colors": [
            "#8B0000",
            "#000000",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Georgia_(1990–2004).svg",
          "svgUrl": "assets/flags/ge_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Flag_of_Georgia_(1990%E2%80%932004).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Georgia_(1990%E2%80%932004).svg",
          "symbolism": "Restored 1918 wine-red flag with black-and-white canton.",
          "whyChanged": "Reinstated from 1990 until the 2004 Rose Revolution.",
          "layout": {
            "type": "solid",
            "colors": [
              "#8B0000"
            ],
            "ratios": null,
            "bg": "#8B0000",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "geo_modern_2004",
          "flagFile": "ge_2004.svg",
          "startYear": 2004,
          "endYear": 2026,
          "regimeName": "Georgia (Five-Cross Flag)",
          "shortName": "Georgia",
          "governmentType": "Republic",
          "capital": "Tbilisi",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#FF0000"
          ],
          "commonsFile": "Flag_of_Georgia.svg",
          "svgUrl": "assets/flags/ge_2004.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_Georgia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Georgia.svg",
          "symbolism": "White field with centered St. George cross and four Bolnisi crosses.",
          "whyChanged": "Adopted in 2004 reviving Georgia’s medieval five-cross heritage.",
          "layout": {
            "type": "cross",
            "colors": [
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": "#FFFFFF",
            "cross": "#FF0000",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "ARM",
      "name": "Armenia",
      "region": "Eastern",
      "defaultCapital": "Yerevan",
      "flags": [
        {
          "id": "arm_early_500",
          "flagFile": "am_1918.svg",
          "startYear": 500,
          "endYear": 1921,
          "regimeName": "Bagratid / Cilician Armenia & First Republic",
          "shortName": "Armenia",
          "governmentType": "Monarchy / Republic",
          "capital": "Ani / Yerevan",
          "aspectRatio": "2:1",
          "colors": [
            "#D90012",
            "#0033A0",
            "#F2A800"
          ],
          "commonsFile": "Flag_of_Armenia.svg",
          "svgUrl": "assets/flags/am_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Flag_of_Armenia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Armenia.svg",
          "symbolism": "Red (highlands/sacrifice), blue (sky), and apricot orange (harvest).",
          "whyChanged": "Adopted by the First Republic of Armenia in 1918.",
          "layout": {
            "type": "h3",
            "colors": [
              "#D90012",
              "#0033A0",
              "#F2A800"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "arm_ssr_1922",
          "flagFile": "am_1952.svg",
          "startYear": 1922,
          "endYear": 1990,
          "regimeName": "Armenian Soviet Socialist Republic",
          "shortName": "Armenian SSR",
          "governmentType": "Socialist",
          "capital": "Yerevan",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#0033A0"
          ],
          "commonsFile": "Flag_of_the_Armenian_Soviet_Socialist_Republic_(1952–1990).svg",
          "svgUrl": "assets/flags/am_1952.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Flag_of_the_Armenian_Soviet_Socialist_Republic_(1952%E2%80%931990).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Armenian_Soviet_Socialist_Republic_(1952%E2%80%931990).svg",
          "symbolism": "Soviet red bisected by an azure blue central band.",
          "whyChanged": "Adopted in 1952 for the Armenian SSR.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#0033A0",
              "#CC0000"
            ],
            "ratios": [
              2,
              1,
              2
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "arm_modern_1991",
          "flagFile": "am_1991.svg",
          "startYear": 1991,
          "endYear": 2026,
          "regimeName": "Republic of Armenia",
          "shortName": "Armenia",
          "governmentType": "Republic",
          "capital": "Yerevan",
          "aspectRatio": "2:1",
          "colors": [
            "#D90012",
            "#0033A0",
            "#F2A800"
          ],
          "commonsFile": "Flag_of_Armenia.svg",
          "svgUrl": "assets/flags/am_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Flag_of_Armenia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Armenia.svg",
          "symbolism": "Red, blue, and orange national tricolour restored.",
          "whyChanged": "Reinstated upon Soviet dissolution in 1990–1991.",
          "layout": {
            "type": "h3",
            "colors": [
              "#D90012",
              "#0033A0",
              "#F2A800"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "AZE",
      "name": "Azerbaijan",
      "region": "Eastern",
      "defaultCapital": "Baku",
      "flags": [
        {
          "id": "aze_early_500",
          "flagFile": "az_1918.svg",
          "startYear": 500,
          "endYear": 1921,
          "regimeName": "Shirvanshahs & Azerbaijan Democratic Republic",
          "shortName": "Azerbaijan",
          "governmentType": "Khanate / Republic",
          "capital": "Shamakhi / Baku",
          "aspectRatio": "2:1",
          "colors": [
            "#00B5E2",
            "#EF3340",
            "#509E2F"
          ],
          "commonsFile": "Flag_of_Azerbaijan.svg",
          "svgUrl": "assets/flags/az_1918.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Flag_of_Azerbaijan.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Azerbaijan.svg",
          "symbolism": "Sky-blue, red, and green tricolour with white crescent and eight-pointed star.",
          "whyChanged": "Adopted by the Azerbaijan Democratic Republic in November 1918.",
          "layout": {
            "type": "h3",
            "colors": [
              "#00B5E2",
              "#EF3340",
              "#509E2F"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "aze_ssr_1922",
          "flagFile": "az_1952.svg",
          "startYear": 1922,
          "endYear": 1990,
          "regimeName": "Azerbaijan Soviet Socialist Republic",
          "shortName": "Azerbaijan SSR",
          "governmentType": "Socialist",
          "capital": "Baku",
          "aspectRatio": "2:1",
          "colors": [
            "#CC0000",
            "#0033A0"
          ],
          "commonsFile": "Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1952–1991).svg",
          "svgUrl": "assets/flags/az_1952.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1952%E2%80%931991).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Azerbaijan_Soviet_Socialist_Republic_(1952%E2%80%931991).svg",
          "symbolism": "Soviet red with blue Caspian lower stripe and hammer & sickle.",
          "whyChanged": "Used during Soviet Azerbaijan until 1991.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CC0000",
              "#CC0000",
              "#0033A0"
            ],
            "ratios": [
              3,
              0,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "aze_modern_1991",
          "flagFile": "az_1991.svg",
          "startYear": 1991,
          "endYear": 2026,
          "regimeName": "Republic of Azerbaijan",
          "shortName": "Azerbaijan",
          "governmentType": "Republic",
          "capital": "Baku",
          "aspectRatio": "2:1",
          "colors": [
            "#00B5E2",
            "#EF3340",
            "#509E2F"
          ],
          "commonsFile": "Flag_of_Azerbaijan.svg",
          "svgUrl": "assets/flags/az_1991.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Flag_of_Azerbaijan.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Azerbaijan.svg",
          "symbolism": "Blue, red, and green tricolour with eight-pointed star and crescent.",
          "whyChanged": "Restored in February 1991 upon independence.",
          "layout": {
            "type": "h3",
            "colors": [
              "#00B5E2",
              "#EF3340",
              "#509E2F"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "XKX",
      "name": "Kosovo",
      "region": "Eastern",
      "defaultCapital": "Pristina",
      "microstateCoords": [
        20.9,
        42.6
      ],
      "flags": [
        {
          "id": "xkx_modern_500",
          "flagFile": "xk_2008.svg",
          "startYear": 500,
          "endYear": 2026,
          "regimeName": "Republic of Kosovo",
          "shortName": "Kosovo",
          "governmentType": "Republic",
          "capital": "Pristina",
          "aspectRatio": "7:5",
          "colors": [
            "#244AA5",
            "#D0A650",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Kosovo.svg",
          "svgUrl": "assets/flags/xk_2008.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Flag_of_Kosovo.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Kosovo.svg",
          "symbolism": "Six white stars arching above the golden map of Kosovo on royal blue.",
          "whyChanged": "Adopted upon Kosovo’s declaration of independence in February 2008.",
          "layout": {
            "type": "solid",
            "colors": [
              "#244AA5"
            ],
            "ratios": null,
            "bg": "#244AA5",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "GRL",
      "name": "Greenland",
      "region": "Northern",
      "defaultCapital": "Nuuk",
      "flags": [
        {
          "id": "grl_colony_500",
          "flagFile": "dk_1219.svg",
          "startYear": 500,
          "endYear": 1984,
          "regimeName": "Danish Colony & County of Greenland",
          "shortName": "Greenland (Denmark)",
          "governmentType": "Colony",
          "capital": "Nuuk",
          "aspectRatio": "37:28",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Denmark.svg",
          "svgUrl": "assets/flags/dk_1219.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Denmark.svg",
          "symbolism": "White Nordic cross on crimson of the Danish Crown.",
          "whyChanged": "Administered as a Danish colony until 1953 and integrated county until 1979 Home Rule.",
          "layout": {
            "type": "nordic",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": "#FFFFFF",
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "grl_erfalasorput_1985",
          "flagFile": "gl_1985.svg",
          "startYear": 1985,
          "endYear": 2026,
          "regimeName": "Greenland (Kalaallit Nunaat)",
          "shortName": "Greenland",
          "governmentType": "Autonomous Territory",
          "capital": "Nuuk",
          "aspectRatio": "3:2",
          "colors": [
            "#FFFFFF",
            "#D00C33"
          ],
          "commonsFile": "Flag_of_Greenland.svg",
          "svgUrl": "assets/flags/gl_1985.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_Greenland.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Greenland.svg",
          "symbolism": "Erfalasorput — white and red bands with counterchanged rising polar sun disk.",
          "whyChanged": "Adopted in June 1985 following Greenland’s 1979 Home Rule Act.",
          "layout": {
            "type": "h2",
            "colors": [
              "#FFFFFF",
              "#D00C33"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "DZA",
      "name": "Algeria (French Algeria)",
      "region": "Southern",
      "defaultCapital": "Algiers",
      "flags": [
        {
          "id": "dza_algiers_500",
          "flagFile": "dz_1600.svg",
          "startYear": 500,
          "endYear": 1829,
          "regimeName": "Zayyanid Kingdom & Ottoman Regency of Algiers",
          "shortName": "Regency of Algiers",
          "governmentType": "Regency",
          "capital": "Algiers",
          "aspectRatio": "3:2",
          "colors": [
            "#CE1126",
            "#007A3D",
            "#FCD116"
          ],
          "commonsFile": "Flag_of_the_Regency_of_Algiers.svg",
          "svgUrl": "assets/flags/dz_1600.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_the_Regency_of_Algiers.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Regency_of_Algiers.svg",
          "symbolism": "Alternate crimson, emerald, and gold stripes flown by Barbary admiralty.",
          "whyChanged": "Flown over the Regency of Algiers prior to the 1830 French landing.",
          "layout": {
            "type": "stripes",
            "colors": [
              "#CE1126",
              "#007A3D",
              "#FCD116",
              "#CE1126",
              "#007A3D"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "dza_french_1830",
          "flagFile": "fr_1830.svg",
          "startYear": 1830,
          "endYear": 1961,
          "regimeName": "French Algeria (Colony & Départements)",
          "shortName": "French Algeria",
          "governmentType": "Colony",
          "capital": "Algiers",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FFFFFF",
            "#ED2939"
          ],
          "commonsFile": "Flag_of_France.svg",
          "svgUrl": "assets/flags/fr_1830.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_France.svg",
          "symbolism": "French Tricolour flown over Algeria under colonial administration.",
          "whyChanged": "Ruled by France from 1830 until Algerian independence in July 1962.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002395",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "dza_modern_1962",
          "flagFile": "dz_1962.svg",
          "startYear": 1962,
          "endYear": 2026,
          "regimeName": "People’s Democratic Republic of Algeria",
          "shortName": "Algeria",
          "governmentType": "Republic",
          "capital": "Algiers",
          "aspectRatio": "3:2",
          "colors": [
            "#006633",
            "#FFFFFF",
            "#D21034"
          ],
          "commonsFile": "Flag_of_Algeria.svg",
          "svgUrl": "assets/flags/dz_1962.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Algeria.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Algeria.svg",
          "symbolism": "Green and white bicolour charged with crimson crescent and star.",
          "whyChanged": "Adopted officially upon Algerian independence in 1962.",
          "layout": {
            "type": "v2",
            "colors": [
              "#006633",
              "#FFFFFF"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "MAR",
      "name": "Morocco (Spanish & French Protectorates)",
      "region": "Southern",
      "defaultCapital": "Rabat / Tétouan",
      "flags": [
        {
          "id": "mar_sultanate_500",
          "flagFile": "ma_1915.svg",
          "startYear": 500,
          "endYear": 1911,
          "regimeName": "Idrisid, Almohad & Alaouite Sultanate of Morocco",
          "shortName": "Morocco (Sultanate)",
          "governmentType": "Monarchy",
          "capital": "Marrakesh / Fez",
          "aspectRatio": "3:2",
          "colors": [
            "#C1272D",
            "#006233"
          ],
          "commonsFile": "Flag_of_Morocco.svg",
          "svgUrl": "assets/flags/ma_1915.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Morocco.svg",
          "symbolism": "Crimson Sherifian banner with the green Seal of Solomon.",
          "whyChanged": "Historical imperial banner of the Moroccan Sultanate prior to 1912 partition.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C1272D"
            ],
            "ratios": null,
            "bg": "#C1272D",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mar_protectorate_1912",
          "flagFile": "ma_1912.svg",
          "startYear": 1912,
          "endYear": 1955,
          "regimeName": "Spanish & French Protectorates in Morocco",
          "shortName": "Colonial Morocco",
          "governmentType": "Colony",
          "capital": "Tétouan / Rabat",
          "aspectRatio": "3:2",
          "colors": [
            "#C1272D",
            "#006233",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Spanish_Morocco_(1912-1937).svg",
          "svgUrl": "assets/flags/ma_1912.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Spanish_Morocco_(1912-1937).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Spanish_Morocco_(1912-1937).svg",
          "symbolism": "Crimson Moroccan field with green canton displaying the five-pointed star.",
          "whyChanged": "Merchant ensign used across the Spanish Protectorate zone alongside French Morocco from 1912 to 1956.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C1272D"
            ],
            "ratios": null,
            "bg": "#C1272D",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "mar_modern_1956",
          "flagFile": "ma_1915.svg",
          "startYear": 1956,
          "endYear": 2026,
          "regimeName": "Kingdom of Morocco",
          "shortName": "Morocco",
          "governmentType": "Monarchy",
          "capital": "Rabat",
          "aspectRatio": "3:2",
          "colors": [
            "#C1272D",
            "#006233"
          ],
          "commonsFile": "Flag_of_Morocco.svg",
          "svgUrl": "assets/flags/ma_1915.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Morocco.svg",
          "symbolism": "Red field bearing the interlaced emerald five-pointed pentagram.",
          "whyChanged": "Restored unconditionally upon Moroccan independence in 1956.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C1272D"
            ],
            "ratios": null,
            "bg": "#C1272D",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "TUN",
      "name": "Tunisia (French Protectorate)",
      "region": "Southern",
      "defaultCapital": "Tunis",
      "flags": [
        {
          "id": "tun_beylik_500",
          "flagFile": "tn_1831.svg",
          "startYear": 500,
          "endYear": 1880,
          "regimeName": "Hafsid Kingdom & Ottoman Beylik of Tunis",
          "shortName": "Beylik of Tunis",
          "governmentType": "Monarchy",
          "capital": "Tunis",
          "aspectRatio": "3:2",
          "colors": [
            "#E70013",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Tunisia.svg",
          "svgUrl": "assets/flags/tn_1831.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Tunisia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Tunisia.svg",
          "symbolism": "Crimson field with centered white disk bearing crescent and star.",
          "whyChanged": "Created by Hussein II Bey around 1827–1831.",
          "layout": {
            "type": "solid",
            "colors": [
              "#E70013"
            ],
            "ratios": null,
            "bg": "#E70013",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "tun_protectorate_1881",
          "flagFile": "tn_1831.svg",
          "startYear": 1881,
          "endYear": 1955,
          "regimeName": "French Protectorate of Tunisia",
          "shortName": "French Tunisia",
          "governmentType": "Colony",
          "capital": "Tunis",
          "aspectRatio": "3:2",
          "colors": [
            "#E70013",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Tunisia.svg",
          "svgUrl": "assets/flags/tn_1831.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Tunisia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Tunisia.svg",
          "symbolism": "Retained under the 1881 Treaty of Bardo French Protectorate.",
          "whyChanged": "Flown locally alongside the French Tricolour until 1956 independence.",
          "layout": {
            "type": "solid",
            "colors": [
              "#E70013"
            ],
            "ratios": null,
            "bg": "#E70013",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "tun_modern_1956",
          "flagFile": "tn_1831.svg",
          "startYear": 1956,
          "endYear": 2026,
          "regimeName": "Republic of Tunisia",
          "shortName": "Tunisia",
          "governmentType": "Republic",
          "capital": "Tunis",
          "aspectRatio": "3:2",
          "colors": [
            "#E70013",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Tunisia.svg",
          "svgUrl": "assets/flags/tn_1831.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Tunisia.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Tunisia.svg",
          "symbolism": "National red banner with white disk, crescent, and five-pointed star.",
          "whyChanged": "Reaffirmed as the sovereign Tunisian national flag in 1956.",
          "layout": {
            "type": "solid",
            "colors": [
              "#E70013"
            ],
            "ratios": null,
            "bg": "#E70013",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LBY",
      "name": "Libya (Italian Libya)",
      "region": "Southern",
      "defaultCapital": "Tripoli",
      "flags": [
        {
          "id": "lby_tripoli_500",
          "flagFile": "ly_1771.svg",
          "startYear": 500,
          "endYear": 1910,
          "regimeName": "Ottoman Tripolitania & Cyrenaica",
          "shortName": "Tripolitania",
          "governmentType": "Regency",
          "capital": "Tripoli",
          "aspectRatio": "3:2",
          "colors": [
            "#CE1126",
            "#007A3D",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Tripoli_reported.svg",
          "svgUrl": "assets/flags/ly_1771.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/75/Flag_of_Tripoli_reported.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Tripoli_reported.svg",
          "symbolism": "Crimson, green, and white striped ensign reported for Karamanli Tripoli.",
          "whyChanged": "Used across Tripoli and Cyrenaica prior to the 1911–1912 Italo-Turkish War.",
          "layout": {
            "type": "stripes",
            "colors": [
              "#CE1126",
              "#007A3D",
              "#FFFFFF",
              "#007A3D",
              "#CE1126"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": false,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lby_italian_1911",
          "flagFile": "it_1861.svg",
          "startYear": 1911,
          "endYear": 1950,
          "regimeName": "Italian Colony of Libya (Tripolitania & Cyrenaica)",
          "shortName": "Italian Libya",
          "governmentType": "Colony",
          "capital": "Tripoli",
          "aspectRatio": "3:2",
          "colors": [
            "#009246",
            "#FFFFFF",
            "#CE2B37"
          ],
          "commonsFile": "Flag_of_Italy_(1861–1946).svg",
          "svgUrl": "assets/flags/it_1861.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Italy_(1861%E2%80%931946).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Italy_(1861%E2%80%931946).svg",
          "symbolism": "Kingdom of Italy tricolour charged with the crowned House of Savoy shield.",
          "whyChanged": "Flown across Italian North Africa from 1911 until Allied/UN trusteeship ended in 1951.",
          "layout": {
            "type": "v3",
            "colors": [
              "#009246",
              "#FFFFFF",
              "#CE2B37"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lby_modern_1951",
          "flagFile": "ly_1951.svg",
          "startYear": 1951,
          "endYear": 2026,
          "regimeName": "Kingdom & State of Libya",
          "shortName": "Libya",
          "governmentType": "Republic",
          "capital": "Tripoli",
          "aspectRatio": "2:1",
          "colors": [
            "#E70013",
            "#000000",
            "#239E46",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Libya.svg",
          "svgUrl": "assets/flags/ly_1951.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Libya.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Libya.svg",
          "symbolism": "Red, double-width black, and green stripes with white crescent and star (Tripolitania, Cyrenaica, Fezzan).",
          "whyChanged": "Adopted at independence in 1951 and restored in 2011.",
          "layout": {
            "type": "h3",
            "colors": [
              "#E70013",
              "#000000",
              "#239E46"
            ],
            "ratios": [
              1,
              2,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "EGY",
      "name": "Egypt (British Protectorate)",
      "region": "Southern",
      "defaultCapital": "Cairo",
      "flags": [
        {
          "id": "egy_ottoman_500",
          "flagFile": "tr_1844.svg",
          "startYear": 500,
          "endYear": 1881,
          "regimeName": "Mamluk Sultanate & Ottoman Khedivate of Egypt",
          "shortName": "Ottoman Egypt",
          "governmentType": "Khedivate",
          "capital": "Cairo",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Ottoman_Empire.svg",
          "svgUrl": "assets/flags/tr_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Ottoman_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ottoman_Empire.svg",
          "symbolism": "Ottoman red crescent and star flown over the Khedivate of Egypt.",
          "whyChanged": "Prevailed until the 1882 Anglo-Egyptian War.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "egy_british_1882",
          "flagFile": "eg_1882.svg",
          "startYear": 1882,
          "endYear": 1921,
          "regimeName": "British Protectorate & Sultanate of Egypt",
          "shortName": "British Egypt",
          "governmentType": "Colony",
          "capital": "Cairo",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Egypt_(1882–1922).svg",
          "svgUrl": "assets/flags/eg_1882.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Flag_of_Egypt_(1882%E2%80%931922).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Egypt_(1882%E2%80%931922).svg",
          "symbolism": "Three white crescents and three stars on crimson Khedival banner.",
          "whyChanged": "Distinguished British-controlled Egypt and the Sultanate of Egypt from 1882 to 1922.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "egy_kingdom_1922",
          "flagFile": "eg_1922.svg",
          "startYear": 1922,
          "endYear": 1952,
          "regimeName": "Kingdom of Egypt",
          "shortName": "Kingdom of Egypt",
          "governmentType": "Monarchy",
          "capital": "Cairo",
          "aspectRatio": "3:2",
          "colors": [
            "#007A3D",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_Egypt_(1922-1958).svg",
          "svgUrl": "assets/flags/eg_1922.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Egypt_(1922-1958).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Egypt_(1922-1958).svg",
          "symbolism": "Emerald green banner with white crescent and three stars (Egypt, Nubia, Sudan).",
          "whyChanged": "Adopted after Egypt’s nominal 1922 independence from Britain.",
          "layout": {
            "type": "solid",
            "colors": [
              "#007A3D"
            ],
            "ratios": null,
            "bg": "#007A3D",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "egy_republic_1953",
          "flagFile": "eg_1984.svg",
          "startYear": 1953,
          "endYear": 2026,
          "regimeName": "Arab Republic of Egypt",
          "shortName": "Egypt",
          "governmentType": "Republic",
          "capital": "Cairo",
          "aspectRatio": "3:2",
          "colors": [
            "#CE1126",
            "#FFFFFF",
            "#000000",
            "#C09300"
          ],
          "commonsFile": "Flag_of_Egypt.svg",
          "svgUrl": "assets/flags/eg_1984.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Egypt.svg",
          "symbolism": "Pan-Arab red-white-black tricolour bearing the Golden Eagle of Saladin.",
          "whyChanged": "Emerged after the 1952 revolution; standardized in 1984.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CE1126",
              "#FFFFFF",
              "#000000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "SYR",
      "name": "Syria (French Mandate)",
      "region": "Southern",
      "defaultCapital": "Damascus",
      "flags": [
        {
          "id": "syr_ottoman_500",
          "flagFile": "tr_1844.svg",
          "startYear": 500,
          "endYear": 1919,
          "regimeName": "Umayyad, Ayyubid & Ottoman Syria",
          "shortName": "Ottoman Syria",
          "governmentType": "Empire",
          "capital": "Damascus",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Ottoman_Empire.svg",
          "svgUrl": "assets/flags/tr_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Ottoman_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ottoman_Empire.svg",
          "symbolism": "Ottoman crimson banner with star and crescent.",
          "whyChanged": "Prevailed across the Syrian vilayets until 1918–1920.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "syr_mandate_1920",
          "flagFile": "sy_1920.svg",
          "startYear": 1920,
          "endYear": 1945,
          "regimeName": "French Mandate for Syria",
          "shortName": "French Syria",
          "governmentType": "Colony",
          "capital": "Damascus",
          "aspectRatio": "3:2",
          "colors": [
            "#006600",
            "#FFFFFF",
            "#000000",
            "#002654"
          ],
          "commonsFile": "Flag_of_Syria_(1930–1932).svg",
          "svgUrl": "assets/flags/sy_1920.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_Syria_(1930%E2%80%931932).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Syria_(1930%E2%80%931932).svg",
          "symbolism": "Green-white-black tricolour with the French Tricolour in the canton.",
          "whyChanged": "Established under the French Mandate for Syria and Lebanon from 1920 until independence.",
          "layout": {
            "type": "h3",
            "colors": [
              "#006600",
              "#FFFFFF",
              "#000000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.25
          }
        },
        {
          "id": "syr_modern_1946",
          "flagFile": "sy_1946.svg",
          "startYear": 1946,
          "endYear": 2024,
          "regimeName": "Syrian Arab Republic (1946–2024)",
          "shortName": "Syria (1946–2024)",
          "governmentType": "Republic",
          "capital": "Damascus",
          "aspectRatio": "3:2",
          "colors": [
            "#CE1126",
            "#FFFFFF",
            "#000000",
            "#007A3D"
          ],
          "commonsFile": "Flag_of_Syria_(1980–2024).svg",
          "svgUrl": "assets/flags/sy_1946.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Flag_of_Syria_(1980%E2%80%932024).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Syria_(1980%E2%80%932024).svg",
          "symbolism": "Red-white-black Arab liberation tricolour with twin green stars.",
          "whyChanged": "Adopted during the United Arab Republic era and readopted from 1980 until December 2024.",
          "layout": {
            "type": "h3",
            "colors": [
              "#CE1126",
              "#FFFFFF",
              "#000000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "syr_new_2025",
          "flagFile": "sy_2025.svg",
          "startYear": 2025,
          "endYear": 2026,
          "regimeName": "Syrian Republic (2024–Present)",
          "shortName": "Syria",
          "governmentType": "Republic",
          "capital": "Damascus",
          "aspectRatio": "3:2",
          "colors": [
            "#007A3D",
            "#FFFFFF",
            "#000000",
            "#CE1126"
          ],
          "commonsFile": "Flag_of_Syria_(2025-).svg",
          "svgUrl": "assets/flags/sy_2025.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/Flag_of_Syria_(2025-).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Syria_(2025-).svg",
          "symbolism": "Green, white, and black horizontal tricolour charged with three crimson five-pointed stars.",
          "whyChanged": "Adopted in December 2024 and codified in 2025, reviving the historic 1932 Syrian independence tricolour.",
          "layout": {
            "type": "h3",
            "colors": [
              "#007A3D",
              "#FFFFFF",
              "#000000"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "LBN",
      "name": "Lebanon (French Mandate)",
      "region": "Southern",
      "defaultCapital": "Beirut",
      "flags": [
        {
          "id": "lbn_ottoman_500",
          "flagFile": "tr_1844.svg",
          "startYear": 500,
          "endYear": 1919,
          "regimeName": "Emirate & Mutasarrifate of Mount Lebanon",
          "shortName": "Mount Lebanon",
          "governmentType": "Autonomy",
          "capital": "Beirut / Deir el Qamar",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Ottoman_Empire.svg",
          "svgUrl": "assets/flags/tr_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Ottoman_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ottoman_Empire.svg",
          "symbolism": "Ottoman red crescent and star.",
          "whyChanged": "Flown over Ottoman Mount Lebanon until 1918–1920.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lbn_mandate_1920",
          "flagFile": "lb_1920.svg",
          "startYear": 1920,
          "endYear": 1942,
          "regimeName": "State of Greater Lebanon (French Mandate)",
          "shortName": "Greater Lebanon",
          "governmentType": "Colony",
          "capital": "Beirut",
          "aspectRatio": "3:2",
          "colors": [
            "#002395",
            "#FFFFFF",
            "#ED2939",
            "#007A3D"
          ],
          "commonsFile": "Flag_of_Lebanon_(1920-1943).svg",
          "svgUrl": "assets/flags/lb_1920.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Flag_of_Lebanon_(1920-1943).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Lebanon_(1920-1943).svg",
          "symbolism": "French Tricolour charged with the green Cedar of Lebanon on the white band.",
          "whyChanged": "Decreed when Greater Lebanon was established under the French Mandate in 1920.",
          "layout": {
            "type": "v3",
            "colors": [
              "#002395",
              "#FFFFFF",
              "#ED2939"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "lbn_modern_1943",
          "flagFile": "lb_1943.svg",
          "startYear": 1943,
          "endYear": 2026,
          "regimeName": "Republic of Lebanon",
          "shortName": "Lebanon",
          "governmentType": "Republic",
          "capital": "Beirut",
          "aspectRatio": "3:2",
          "colors": [
            "#ED1C24",
            "#FFFFFF",
            "#00A651"
          ],
          "commonsFile": "Flag_of_Lebanon.svg",
          "svgUrl": "assets/flags/lb_1943.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/5/59/Flag_of_Lebanon.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Lebanon.svg",
          "symbolism": "Crimson stripes framing white with the evergreen Lebanon Cedar.",
          "whyChanged": "Created upon independence from the French Mandate in November 1943.",
          "layout": {
            "type": "h3",
            "colors": [
              "#ED1C24",
              "#FFFFFF",
              "#ED1C24"
            ],
            "ratios": [
              1,
              2,
              1
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "PAL",
      "name": "Palestine Mandate & Israel",
      "region": "Southern",
      "defaultCapital": "Jerusalem",
      "flags": [
        {
          "id": "pal_ottoman_500",
          "flagFile": "tr_1844.svg",
          "startYear": 500,
          "endYear": 1919,
          "regimeName": "Crusader & Ottoman Southern Levant",
          "shortName": "Ottoman Levant",
          "governmentType": "Empire",
          "capital": "Jerusalem",
          "aspectRatio": "3:2",
          "colors": [
            "#C8102E",
            "#FFFFFF"
          ],
          "commonsFile": "Flag_of_the_Ottoman_Empire.svg",
          "svgUrl": "assets/flags/tr_1844.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_the_Ottoman_Empire.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Ottoman_Empire.svg",
          "symbolism": "Ottoman crescent banner over the Mutasarrifate of Jerusalem.",
          "whyChanged": "Prevailed until British forces entered Jerusalem in December 1917.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pal_mandate_1920",
          "flagFile": "pal_1927.svg",
          "startYear": 1920,
          "endYear": 1947,
          "regimeName": "British Mandate for Palestine",
          "shortName": "Palestine Mandate",
          "governmentType": "Colony",
          "capital": "Jerusalem",
          "aspectRatio": "2:1",
          "colors": [
            "#C8102E",
            "#012169",
            "#FFFFFF"
          ],
          "commonsFile": "Ensign_of_the_Palestine_Mandate_(1927–1948).svg",
          "svgUrl": "assets/flags/pal_1927.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/7/77/Ensign_of_the_Palestine_Mandate_(1927%E2%80%931948).svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Ensign_of_the_Palestine_Mandate_(1927%E2%80%931948).svg",
          "symbolism": "British Red Ensign defaced with a white roundel inscribed \"Palestine\".",
          "whyChanged": "Flown officially under the British Mandate from 1927 until May 1948.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "pal_israel_1948",
          "flagFile": "il_1948.svg",
          "startYear": 1948,
          "endYear": 2026,
          "regimeName": "State of Israel",
          "shortName": "Israel",
          "governmentType": "Republic",
          "capital": "Jerusalem",
          "aspectRatio": "11:8",
          "colors": [
            "#FFFFFF",
            "#0038B8"
          ],
          "commonsFile": "Flag_of_Israel.svg",
          "svgUrl": "assets/flags/il_1948.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Flag_of_Israel.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_Israel.svg",
          "symbolism": "Two sky-blue tallit stripes framing the blue Star of David on white.",
          "whyChanged": "Adopted in October 1948 following the end of the British Mandate.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FFFFFF",
              "#0038B8",
              "#FFFFFF",
              "#0038B8",
              "#FFFFFF"
            ],
            "ratios": [
              3,
              5,
              16,
              5,
              3
            ],
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    },
    {
      "code": "IND",
      "name": "British India (British Raj)",
      "region": "Southern",
      "defaultCapital": "Calcutta / New Delhi",
      "flags": [
        {
          "id": "ind_raj_500",
          "flagFile": "in_1858.svg",
          "startYear": 500,
          "endYear": 1947,
          "regimeName": "British India (British Raj)",
          "shortName": "British India",
          "governmentType": "Colony",
          "capital": "Calcutta / New Delhi",
          "aspectRatio": "2:1",
          "colors": [
            "#C8102E",
            "#012169",
            "#FFFFFF",
            "#FCD116"
          ],
          "commonsFile": "British_Raj_Red_Ensign.svg",
          "svgUrl": "assets/flags/in_1858.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/British_Raj_Red_Ensign.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:British_Raj_Red_Ensign.svg",
          "symbolism": "British Red Ensign defaced with the crowned Star of India emblem.",
          "whyChanged": "Civil and international ensign representing the Indian Empire under British Crown rule until 1947.",
          "layout": {
            "type": "solid",
            "colors": [
              "#C8102E"
            ],
            "ratios": null,
            "bg": "#C8102E",
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        },
        {
          "id": "ind_modern_1948",
          "flagFile": "in_1947.svg",
          "startYear": 1948,
          "endYear": 2026,
          "regimeName": "Republic of India",
          "shortName": "India",
          "governmentType": "Republic",
          "capital": "New Delhi",
          "aspectRatio": "3:2",
          "colors": [
            "#FF9933",
            "#FFFFFF",
            "#138808",
            "#000080"
          ],
          "commonsFile": "Flag_of_India.svg",
          "svgUrl": "assets/flags/in_1947.svg",
          "wikimediaUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
          "commonsPageUrl": "https://commons.wikimedia.org/wiki/File:Flag_of_India.svg",
          "symbolism": "Saffron, white, and India green tricolour bearing the navy Ashoka Chakra.",
          "whyChanged": "Adopted upon Indian independence in 1947.",
          "layout": {
            "type": "h3",
            "colors": [
              "#FF9933",
              "#FFFFFF",
              "#138808"
            ],
            "ratios": null,
            "bg": null,
            "cross": null,
            "fim": null,
            "hasEmblem": true,
            "emblemAnchorX": 0.5
          }
        }
      ]
    }
  ]
};
