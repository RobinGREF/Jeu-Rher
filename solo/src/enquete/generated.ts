// Fichier généré par gen.ts — ne pas modifier à la main.
import type { Puzzle } from './engine';
export const GENERATED: Puzzle[] = [
 {
  "id": "e1",
  "titre": "Le dernier verre",
  "niveau": 1,
  "n": 4,
  "rooms": [
   [
    0,
    0,
    0,
    0
   ],
   [
    1,
    0,
    0,
    0
   ],
   [
    1,
    1,
    1,
    2
   ],
   [
    1,
    1,
    2,
    2
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      1,
      0
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      0,
      1
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      1,
      2
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      1,
      3
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      2,
      2
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "W",
    "from": 2,
    "len": 2
   },
   {
    "side": "W",
    "from": 1,
    "len": 2
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Léa"
   },
   {
    "g": "F",
    "name": "Jade"
   },
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "H",
    "name": "Théo"
   }
  ],
  "victim": 2,
  "clues": [
   {
    "t": "next",
    "who": 0,
    "kind": "etagere"
   },
   {
    "t": "window",
    "who": 1
   },
   {
    "t": "diag",
    "who": 3,
    "of": [
     1,
     0
    ]
   }
  ],
  "solution": [
   [
    0,
    3
   ],
   [
    1,
    0
   ],
   [
    2,
    1
   ],
   [
    3,
    2
   ]
  ],
  "noEmptyRoom": true
 },
 {
  "id": "e2",
  "titre": "Panne de courant",
  "niveau": 1,
  "n": 4,
  "rooms": [
   [
    2,
    0,
    0,
    0
   ],
   [
    2,
    2,
    2,
    1
   ],
   [
    2,
    2,
    1,
    1
   ],
   [
    2,
    2,
    1,
    1
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      1,
      3
     ],
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      1,
      0
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      2,
      1
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "N",
    "from": 0,
    "len": 2
   },
   {
    "side": "S",
    "from": 2,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Chloé"
   },
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "F",
    "name": "Ana"
   },
   {
    "g": "H",
    "name": "Hugo"
   }
  ],
  "victim": 1,
  "clues": [
   {
    "t": "objInRoom",
    "who": 3,
    "kind": "table"
   },
   {
    "t": "noGender",
    "who": 2,
    "g": "H"
   },
   {
    "t": "not",
    "c": {
     "t": "room",
     "who": 2,
     "room": 0
    }
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 2,
     "of": [
      0
     ]
    }
   },
   {
    "t": "north",
    "who": 2,
    "of": 3
   }
  ],
  "solution": [
   [
    0,
    3
   ],
   [
    1,
    1
   ],
   [
    2,
    2
   ],
   [
    3,
    0
   ]
  ],
  "noEmptyRoom": true
 },
 {
  "id": "e3",
  "titre": "Le testament",
  "niveau": 2,
  "n": 5,
  "rooms": [
   [
    0,
    0,
    0,
    2,
    2
   ],
   [
    0,
    0,
    2,
    2,
    2
   ],
   [
    0,
    0,
    3,
    2,
    2
   ],
   [
    1,
    1,
    1,
    1,
    2
   ],
   [
    1,
    1,
    1,
    1,
    1
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      2,
      0
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      0,
      3
     ],
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      1,
      3
     ],
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      4,
      0
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      1,
      4
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      1,
      0
     ],
     [
      1,
      1
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "E",
    "from": 4,
    "len": 1
   },
   {
    "side": "S",
    "from": 2,
    "len": 1
   },
   {
    "side": "E",
    "from": 3,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Manon"
   },
   {
    "g": "H",
    "name": "Yanis"
   },
   {
    "g": "H",
    "name": "Samy"
   },
   {
    "g": "H",
    "name": "Rémi"
   },
   {
    "g": "F",
    "name": "Violette"
   }
  ],
  "victim": 4,
  "clues": [
   {
    "t": "objInRoom",
    "who": 0,
    "kind": "carton"
   },
   {
    "t": "aloneOn",
    "who": 1,
    "kind": "lit"
   },
   {
    "t": "alone",
    "who": 2
   },
   {
    "t": "objInRoom",
    "who": 2,
    "kind": "lit"
   },
   {
    "t": "diag",
    "who": 1,
    "of": [
     0
    ]
   },
   {
    "t": "north",
    "who": 1,
    "of": 4
   },
   {
    "t": "room",
    "who": 3,
    "room": 1
   },
   {
    "t": "diag",
    "who": 3,
    "of": [
     0,
     2
    ]
   }
  ],
  "solution": [
   [
    0,
    1
   ],
   [
    1,
    0
   ],
   [
    2,
    3
   ],
   [
    3,
    2
   ],
   [
    4,
    4
   ]
  ]
 },
 {
  "id": "e4",
  "titre": "Nuit d'orage",
  "niveau": 2,
  "n": 5,
  "rooms": [
   [
    1,
    1,
    0,
    0,
    0
   ],
   [
    2,
    2,
    0,
    0,
    0
   ],
   [
    2,
    2,
    3,
    3,
    3
   ],
   [
    2,
    2,
    3,
    3,
    3
   ],
   [
    2,
    2,
    2,
    2,
    3
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      4,
      1
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      0,
      0
     ],
     [
      0,
      1
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      4,
      4
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      1,
      2
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      4,
      0
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "W",
    "from": 3,
    "len": 1
   },
   {
    "side": "S",
    "from": 3,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Manon"
   },
   {
    "g": "H",
    "name": "Bruno"
   },
   {
    "g": "H",
    "name": "Rémi"
   },
   {
    "g": "F",
    "name": "Violette"
   },
   {
    "g": "H",
    "name": "Paul"
   }
  ],
  "victim": 3,
  "clues": [
   {
    "t": "not",
    "c": {
     "t": "room",
     "who": 0,
     "room": 3
    }
   },
   {
    "t": "south",
    "who": 2,
    "of": 1
   },
   {
    "t": "west",
    "who": 2,
    "of": 3
   },
   {
    "t": "diag",
    "who": 4,
    "of": [
     1
    ]
   },
   {
    "t": "on",
    "who": 4,
    "kind": "fauteuil"
   }
  ],
  "solution": [
   [
    0,
    0
   ],
   [
    1,
    4
   ],
   [
    2,
    2
   ],
   [
    3,
    3
   ],
   [
    4,
    1
   ]
  ],
  "noEmptyRoom": true
 },
 {
  "id": "e5",
  "titre": "La soirée de Victor",
  "niveau": 3,
  "n": 6,
  "rooms": [
   [
    0,
    0,
    0,
    0,
    2,
    2
   ],
   [
    1,
    1,
    0,
    2,
    2,
    2
   ],
   [
    1,
    1,
    0,
    2,
    2,
    2
   ],
   [
    1,
    3,
    3,
    4,
    4,
    2
   ],
   [
    1,
    1,
    4,
    4,
    4,
    4
   ],
   [
    1,
    1,
    1,
    4,
    4,
    4
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      4,
      3
     ],
     [
      5,
      3
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      2,
      2
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      4,
      2
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      0,
      4
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      0,
      1
     ],
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      4,
      5
     ],
     [
      5,
      5
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      1,
      4
     ],
     [
      2,
      4
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      2,
      5
     ],
     [
      3,
      5
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "W",
    "from": 0,
    "len": 1
   },
   {
    "side": "S",
    "from": 4,
    "len": 1
   },
   {
    "side": "W",
    "from": 4,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Chloé"
   },
   {
    "g": "H",
    "name": "Karim"
   },
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "H",
    "name": "Paul"
   },
   {
    "g": "F",
    "name": "Manon"
   },
   {
    "g": "F",
    "name": "Nora"
   }
  ],
  "victim": 2,
  "clues": [
   {
    "t": "roomExact",
    "who": 3,
    "others": [
     1,
     5
    ]
   },
   {
    "t": "north",
    "who": 0,
    "of": 2
   },
   {
    "t": "aloneWith",
    "who": 0,
    "with": 2
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 1,
     "of": [
      5
     ]
    }
   },
   {
    "t": "south",
    "who": 4,
    "of": 3
   },
   {
    "t": "diag",
    "who": 4,
    "of": [
     1,
     0
    ]
   },
   {
    "t": "east",
    "who": 5,
    "of": 3
   },
   {
    "t": "south",
    "who": 5,
    "of": 4
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 5,
     "of": [
      4
     ]
    }
   }
  ],
  "solution": [
   [
    0,
    5
   ],
   [
    1,
    1
   ],
   [
    2,
    3
   ],
   [
    3,
    0
   ],
   [
    4,
    4
   ],
   [
    5,
    2
   ]
  ]
 },
 {
  "id": "e6",
  "titre": "Le week-end au manoir",
  "niveau": 3,
  "n": 6,
  "rooms": [
   [
    4,
    2,
    2,
    2,
    0,
    0
   ],
   [
    4,
    4,
    2,
    2,
    1,
    0
   ],
   [
    4,
    4,
    4,
    2,
    1,
    1
   ],
   [
    4,
    4,
    1,
    1,
    1,
    1
   ],
   [
    3,
    3,
    3,
    3,
    1,
    1
   ],
   [
    3,
    3,
    3,
    3,
    1,
    1
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      4,
      0
     ],
     [
      5,
      0
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      3,
      2
     ],
     [
      3,
      3
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      4,
      3
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      0,
      2
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      1,
      1
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      0,
      3
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      1,
      3
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      2,
      0
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "W",
    "from": 1,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "H",
    "name": "Yanis"
   },
   {
    "g": "F",
    "name": "Ana"
   },
   {
    "g": "F",
    "name": "Jade"
   },
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "F",
    "name": "Emma"
   },
   {
    "g": "H",
    "name": "Hugo"
   }
  ],
  "victim": 3,
  "clues": [
   {
    "t": "aloneOn",
    "who": 1,
    "kind": "fauteuil"
   },
   {
    "t": "east",
    "who": 0,
    "of": 1
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 1,
     "of": [
      0
     ]
    }
   },
   {
    "t": "room",
    "who": 1,
    "room": 2
   },
   {
    "t": "north",
    "who": 2,
    "of": 3
   },
   {
    "t": "south",
    "who": 2,
    "of": 0
   },
   {
    "t": "south",
    "who": 4,
    "of": 3
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 5,
     "of": [
      1
     ]
    }
   },
   {
    "t": "south",
    "who": 5,
    "of": 3
   },
   {
    "t": "west",
    "who": 5,
    "of": 4
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 5,
     "of": [
      0
     ]
    }
   }
  ],
  "solution": [
   [
    0,
    5
   ],
   [
    1,
    3
   ],
   [
    2,
    2
   ],
   [
    3,
    0
   ],
   [
    4,
    4
   ],
   [
    5,
    1
   ]
  ]
 },
 {
  "id": "e7",
  "titre": "Crime au vernissage",
  "niveau": 3,
  "n": 6,
  "rooms": [
   [
    4,
    2,
    2,
    0,
    0,
    0
   ],
   [
    4,
    4,
    2,
    0,
    1,
    1
   ],
   [
    4,
    4,
    0,
    0,
    1,
    1
   ],
   [
    4,
    4,
    1,
    1,
    1,
    3
   ],
   [
    4,
    1,
    1,
    1,
    1,
    3
   ],
   [
    1,
    1,
    1,
    1,
    3,
    3
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      5,
      0
     ],
     [
      5,
      1
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      2,
      0
     ],
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      0,
      3
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      2,
      4
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      2,
      5
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      5,
      4
     ],
     [
      5,
      5
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      4,
      0
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      1,
      4
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "E",
    "from": 3,
    "len": 2
   }
  ],
  "people": [
   {
    "g": "F",
    "name": "Violette"
   },
   {
    "g": "F",
    "name": "Emma"
   },
   {
    "g": "F",
    "name": "Nora"
   },
   {
    "g": "H",
    "name": "Rémi"
   },
   {
    "g": "H",
    "name": "Théo"
   },
   {
    "g": "H",
    "name": "Karim"
   }
  ],
  "victim": 0,
  "clues": [
   {
    "t": "noGender",
    "who": 3,
    "g": "F"
   },
   {
    "t": "aloneOn",
    "who": 2,
    "kind": "tapis"
   },
   {
    "t": "noGender",
    "who": 4,
    "g": "F"
   },
   {
    "t": "north",
    "who": 1,
    "of": 4
   },
   {
    "t": "diag",
    "who": 3,
    "of": [
     1,
     0
    ]
   },
   {
    "t": "east",
    "who": 3,
    "of": 2
   },
   {
    "t": "west",
    "who": 5,
    "of": 2
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 5,
     "of": [
      4
     ]
    }
   },
   {
    "t": "diag",
    "who": 5,
    "of": [
     4,
     0
    ]
   }
  ],
  "solution": [
   [
    0,
    5
   ],
   [
    1,
    3
   ],
   [
    2,
    1
   ],
   [
    3,
    2
   ],
   [
    4,
    4
   ],
   [
    5,
    0
   ]
  ]
 },
 {
  "id": "e8",
  "titre": "Le vieux moulin",
  "niveau": 4,
  "n": 7,
  "rooms": [
   [
    2,
    2,
    2,
    2,
    1,
    3,
    3
   ],
   [
    2,
    2,
    1,
    1,
    1,
    1,
    3
   ],
   [
    2,
    2,
    1,
    1,
    1,
    1,
    1
   ],
   [
    2,
    2,
    1,
    0,
    1,
    1,
    1
   ],
   [
    1,
    1,
    1,
    1,
    1,
    1,
    1
   ],
   [
    1,
    1,
    1,
    1,
    4,
    4,
    4
   ],
   [
    1,
    1,
    1,
    4,
    4,
    4,
    4
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      5,
      1
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      1,
      5
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      2,
      4
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      4,
      4
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      3,
      6
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      6,
      6
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      6,
      2
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      0,
      5
     ],
     [
      0,
      6
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      6,
      4
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      2,
      2
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "N",
    "from": 1,
    "len": 1
   },
   {
    "side": "W",
    "from": 4,
    "len": 2
   },
   {
    "side": "W",
    "from": 2,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "H",
    "name": "Samy"
   },
   {
    "g": "F",
    "name": "Nora"
   },
   {
    "g": "F",
    "name": "Jade"
   },
   {
    "g": "F",
    "name": "Inès"
   },
   {
    "g": "H",
    "name": "Denis"
   },
   {
    "g": "H",
    "name": "Karim"
   }
  ],
  "victim": 0,
  "clues": [
   {
    "t": "objInRoom",
    "who": 5,
    "kind": "etagere"
   },
   {
    "t": "south",
    "who": 1,
    "of": 0
   },
   {
    "t": "west",
    "who": 1,
    "of": 4
   },
   {
    "t": "north",
    "who": 1,
    "of": 4
   },
   {
    "t": "south",
    "who": 2,
    "of": 1
   },
   {
    "t": "diag",
    "who": 2,
    "of": [
     0,
     1
    ]
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 3,
     "of": [
      0
     ]
    }
   },
   {
    "t": "not",
    "c": {
     "t": "next",
     "who": 3,
     "kind": "table"
    }
   },
   {
    "t": "not",
    "c": {
     "t": "next",
     "who": 3,
     "kind": "etagere"
    }
   },
   {
    "t": "diag",
    "who": 3,
    "of": [
     5
    ]
   },
   {
    "t": "diag",
    "who": 4,
    "of": [
     0
    ]
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 4,
     "of": [
      2
     ]
    }
   },
   {
    "t": "not",
    "c": {
     "t": "next",
     "who": 5,
     "kind": "etagere"
    }
   },
   {
    "t": "west",
    "who": 6,
    "of": 1
   }
  ],
  "solution": [
   [
    0,
    2
   ],
   [
    1,
    4
   ],
   [
    2,
    5
   ],
   [
    3,
    1
   ],
   [
    4,
    6
   ],
   [
    5,
    3
   ],
   [
    6,
    0
   ]
  ]
 },
 {
  "id": "e9",
  "titre": "Fête surprise",
  "niveau": 4,
  "n": 7,
  "rooms": [
   [
    4,
    4,
    4,
    4,
    4,
    4,
    4
   ],
   [
    4,
    4,
    4,
    4,
    4,
    4,
    3
   ],
   [
    4,
    4,
    4,
    4,
    3,
    3,
    3
   ],
   [
    4,
    4,
    3,
    3,
    3,
    3,
    3
   ],
   [
    0,
    0,
    0,
    0,
    2,
    2,
    2
   ],
   [
    0,
    0,
    0,
    0,
    2,
    2,
    2
   ],
   [
    1,
    0,
    0,
    0,
    2,
    2,
    2
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      6,
      3
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      5,
      4
     ],
     [
      6,
      4
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      2,
      2
     ],
     [
      2,
      3
     ]
    ]
   },
   {
    "kind": "table",
    "cells": [
     [
      3,
      0
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      5,
      2
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      2,
      6
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      3,
      2
     ],
     [
      3,
      3
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      6,
      1
     ],
     [
      6,
      2
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      2,
      1
     ]
    ]
   },
   {
    "kind": "lit",
    "cells": [
     [
      4,
      3
     ],
     [
      5,
      3
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "S",
    "from": 3,
    "len": 2
   },
   {
    "side": "W",
    "from": 3,
    "len": 2
   },
   {
    "side": "N",
    "from": 2,
    "len": 1
   },
   {
    "side": "S",
    "from": 2,
    "len": 1
   }
  ],
  "people": [
   {
    "g": "H",
    "name": "Denis"
   },
   {
    "g": "F",
    "name": "Nora"
   },
   {
    "g": "H",
    "name": "Bruno"
   },
   {
    "g": "F",
    "name": "Inès"
   },
   {
    "g": "H",
    "name": "Victor"
   },
   {
    "g": "H",
    "name": "Samy"
   },
   {
    "g": "F",
    "name": "Ana"
   }
  ],
  "victim": 4,
  "clues": [
   {
    "t": "objInRoom",
    "who": 6,
    "kind": "fauteuil"
   },
   {
    "t": "north",
    "who": 0,
    "of": 2
   },
   {
    "t": "roomExact",
    "who": 1,
    "others": [
     0,
     3
    ]
   },
   {
    "t": "diag",
    "who": 0,
    "of": [
     1,
     4
    ]
   },
   {
    "t": "north",
    "who": 1,
    "of": 3
   },
   {
    "t": "east",
    "who": 1,
    "of": 0
   },
   {
    "t": "not",
    "c": {
     "t": "on",
     "who": 2,
     "kind": "lit"
    }
   },
   {
    "t": "diag",
    "who": 2,
    "of": [
     1,
     0
    ]
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 3,
     "of": [
      0
     ]
    }
   },
   {
    "t": "south",
    "who": 3,
    "of": 0
   },
   {
    "t": "north",
    "who": 5,
    "of": 6
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 5,
     "of": [
      4
     ]
    }
   },
   {
    "t": "south",
    "who": 5,
    "of": 4
   },
   {
    "t": "diag",
    "who": 6,
    "of": [
     4
    ]
   }
  ],
  "solution": [
   [
    0,
    3
   ],
   [
    1,
    4
   ],
   [
    2,
    5
   ],
   [
    3,
    1
   ],
   [
    4,
    0
   ],
   [
    5,
    6
   ],
   [
    6,
    2
   ]
  ]
 },
 {
  "id": "e10",
  "titre": "Le carnet noir",
  "niveau": 5,
  "n": 8,
  "rooms": [
   [
    0,
    0,
    0,
    5,
    5,
    5,
    4,
    4
   ],
   [
    0,
    0,
    0,
    5,
    5,
    5,
    4,
    4
   ],
   [
    0,
    0,
    0,
    5,
    3,
    3,
    4,
    4
   ],
   [
    0,
    0,
    0,
    3,
    3,
    3,
    3,
    4
   ],
   [
    2,
    2,
    2,
    2,
    3,
    3,
    1,
    1
   ],
   [
    2,
    2,
    2,
    2,
    3,
    3,
    1,
    1
   ],
   [
    2,
    2,
    2,
    2,
    3,
    3,
    1,
    1
   ],
   [
    2,
    3,
    3,
    3,
    3,
    3,
    1,
    1
   ]
  ],
  "roomNames": [
   "Cuisine",
   "Salon",
   "Chambre",
   "Bureau",
   "Garage",
   "Cave"
  ],
  "objects": [
   {
    "kind": "fauteuil",
    "cells": [
     [
      5,
      5
     ]
    ]
   },
   {
    "kind": "tapis",
    "cells": [
     [
      5,
      1
     ],
     [
      6,
      1
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      2,
      5
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      3,
      7
     ]
    ]
   },
   {
    "kind": "plante",
    "cells": [
     [
      6,
      2
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      6,
      0
     ]
    ]
   },
   {
    "kind": "etagere",
    "cells": [
     [
      5,
      0
     ]
    ]
   },
   {
    "kind": "tv",
    "cells": [
     [
      0,
      0
     ]
    ]
   },
   {
    "kind": "fauteuil",
    "cells": [
     [
      4,
      4
     ]
    ]
   },
   {
    "kind": "carton",
    "cells": [
     [
      2,
      2
     ]
    ]
   },
   {
    "kind": "caisse",
    "cells": [
     [
      2,
      0
     ]
    ]
   }
  ],
  "windows": [
   {
    "side": "S",
    "from": 6,
    "len": 2
   }
  ],
  "people": [
   {
    "g": "H",
    "name": "Karim"
   },
   {
    "g": "H",
    "name": "Denis"
   },
   {
    "g": "F",
    "name": "Nora"
   },
   {
    "g": "F",
    "name": "Jade"
   },
   {
    "g": "F",
    "name": "Ana"
   },
   {
    "g": "H",
    "name": "Samy"
   },
   {
    "g": "H",
    "name": "Yanis"
   },
   {
    "g": "F",
    "name": "Violette"
   }
  ],
  "victim": 7,
  "clues": [
   {
    "t": "objInRoom",
    "who": 3,
    "kind": "caisse"
   },
   {
    "t": "north",
    "who": 0,
    "of": 2
   },
   {
    "t": "not",
    "c": {
     "t": "next",
     "who": 0,
     "kind": "caisse"
    }
   },
   {
    "t": "aloneWith",
    "who": 1,
    "with": 2
   },
   {
    "t": "aloneWith",
    "who": 5,
    "with": 7
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 0,
     "of": [
      2
     ]
    }
   },
   {
    "t": "room",
    "who": 1,
    "room": 5
   },
   {
    "t": "diag",
    "who": 1,
    "of": [
     4,
     0
    ]
   },
   {
    "t": "diag",
    "who": 1,
    "of": [
     5,
     2
    ]
   },
   {
    "t": "north",
    "who": 1,
    "of": 2
   },
   {
    "t": "not",
    "c": {
     "t": "next",
     "who": 3,
     "kind": "etagere"
    }
   },
   {
    "t": "not",
    "c": {
     "t": "on",
     "who": 3,
     "kind": "tapis"
    }
   },
   {
    "t": "room",
    "who": 4,
    "room": 2
   },
   {
    "t": "diag",
    "who": 5,
    "of": [
     0
    ]
   },
   {
    "t": "not",
    "c": {
     "t": "diag",
     "who": 6,
     "of": [
      5
     ]
    }
   }
  ],
  "solution": [
   [
    0,
    2
   ],
   [
    1,
    4
   ],
   [
    2,
    3
   ],
   [
    3,
    0
   ],
   [
    4,
    1
   ],
   [
    5,
    7
   ],
   [
    6,
    5
   ],
   [
    7,
    6
   ]
  ]
 }
];
