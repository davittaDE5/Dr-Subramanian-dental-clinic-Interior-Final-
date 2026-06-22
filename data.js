var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.08414832822104579,
          "pitch": 0.4313404500023257,
          "rotation": 0,
          "target": "3-waiting"
        },
        {
          "yaw": -0.08855674669355729,
          "pitch": 0.2176819538084338,
          "rotation": 0,
          "target": "4-reception"
        },
        {
          "yaw": -0.035177001155462406,
          "pitch": 0.9416982581651965,
          "rotation": 21.991148575128566,
          "target": "0-entrance"
        },
        {
          "yaw": -0.6980498675356515,
          "pitch": -0.142762255483305,
          "rotation": 4.71238898038469,
          "target": "5-first-floor-stairs"
        },
        {
          "yaw": -0.5574066124576689,
          "pitch": 0.33883131442187064,
          "rotation": 3.141592653589793,
          "target": "1-basement-waiting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-basement-waiting",
      "name": "Basement Waiting",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.19511745981066575,
          "pitch": 0.2759711588999618,
          "rotation": 0,
          "target": "2-basement-dental-op"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-basement-dental-op",
      "name": "Basement Dental Op",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -2.768305417828156,
          "pitch": 0.43097054864279016,
          "rotation": 0,
          "target": "1-basement-waiting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-waiting",
      "name": "Waiting",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.19745494301219502,
          "pitch": 0.5849435887374597,
          "rotation": 0,
          "target": "4-reception"
        },
        {
          "yaw": -2.9798685571344787,
          "pitch": 0.983499094140976,
          "rotation": 11.780972450961727,
          "target": "3-waiting"
        },
        {
          "yaw": -3.095560666629842,
          "pitch": 0.26557271914094294,
          "rotation": 0,
          "target": "0-entrance"
        },
        {
          "yaw": -2.5976247525905674,
          "pitch": 0.3786776303829278,
          "rotation": 3.141592653589793,
          "target": "1-basement-waiting"
        },
        {
          "yaw": -2.5192678980834877,
          "pitch": -0.10940295939550282,
          "rotation": 5.497787143782138,
          "target": "5-first-floor-stairs"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-reception",
      "name": "Reception",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.03150791644659279,
        "pitch": -0.07714915074559592,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -3.1021493776969553,
          "pitch": 0.07992034183677177,
          "rotation": 0,
          "target": "0-entrance"
        },
        {
          "yaw": -2.7828310023603926,
          "pitch": -0.058836882156487746,
          "rotation": 5.497787143782138,
          "target": "5-first-floor-stairs"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-first-floor-stairs",
      "name": "First floor Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 0.4738411511032865,
          "pitch": 0.6655091373158406,
          "rotation": 1.5707963267948966,
          "target": "6-1st-floor-lobby"
        },
        {
          "yaw": -0.4479055340298874,
          "pitch": 0.673839963707028,
          "rotation": 3.141592653589793,
          "target": "3-waiting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-1st-floor-lobby",
      "name": "1st floor lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.45442790042353387,
          "pitch": 0.34832306964271,
          "rotation": 0,
          "target": "5-first-floor-stairs"
        },
        {
          "yaw": -0.8731397248093984,
          "pitch": 0.292740082519245,
          "rotation": 0,
          "target": "7-dental-op-1"
        },
        {
          "yaw": 0.9806300267510277,
          "pitch": 0.7367349698594943,
          "rotation": 0,
          "target": "8-dental-op-2"
        },
        {
          "yaw": 0.5663395976926093,
          "pitch": 0.3320144212656455,
          "rotation": 5.497787143782138,
          "target": "9-dental-op-3"
        },
        {
          "yaw": -0.4485560692325361,
          "pitch": -0.21334444735515312,
          "rotation": 0,
          "target": "10-2nd-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-dental-op-1",
      "name": "Dental op 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 3.090580928722493,
          "pitch": 0.5550705464315246,
          "rotation": 0,
          "target": "6-1st-floor-lobby"
        },
        {
          "yaw": 3.032762845247202,
          "pitch": 0.1313119675190464,
          "rotation": 0,
          "target": "9-dental-op-3"
        },
        {
          "yaw": -3.117561184908322,
          "pitch": 0.139747399664099,
          "rotation": 1.5707963267948966,
          "target": "8-dental-op-2"
        },
        {
          "yaw": 2.7672466098055972,
          "pitch": 0.33010451077138825,
          "rotation": 4.71238898038469,
          "target": "5-first-floor-stairs"
        },
        {
          "yaw": 2.762379315185621,
          "pitch": -0.2540470411805913,
          "rotation": 0,
          "target": "10-2nd-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-dental-op-2",
      "name": "Dental op 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.13027233459052034,
          "pitch": 0.3347832727576012,
          "rotation": 0,
          "target": "9-dental-op-3"
        },
        {
          "yaw": -1.1530237621778916,
          "pitch": 0.4624908191133237,
          "rotation": 0,
          "target": "6-1st-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-dental-op-3",
      "name": "Dental op 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -2.8605477997262696,
          "pitch": 0.5278406140727725,
          "rotation": 0,
          "target": "8-dental-op-2"
        },
        {
          "yaw": -2.3664490756750975,
          "pitch": 0.4541692454853017,
          "rotation": 0.7853981633974483,
          "target": "6-1st-floor-lobby"
        },
        {
          "yaw": -2.11054127307413,
          "pitch": 0.15203173467190823,
          "rotation": 0,
          "target": "7-dental-op-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-2nd-floor-lobby",
      "name": "2nd floor lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.4932125156628899,
          "pitch": 0.26668718033407046,
          "rotation": 0,
          "target": "5-first-floor-stairs"
        },
        {
          "yaw": -1.537760167077744,
          "pitch": 0.5142243441025478,
          "rotation": 5.497787143782138,
          "target": "11-pediatric-op"
        },
        {
          "yaw": 1.4080464008506297,
          "pitch": 0.4870750565640325,
          "rotation": 5.497787143782138,
          "target": "12-doctors-room"
        },
        {
          "yaw": -0.524378696435857,
          "pitch": -0.17547031543842984,
          "rotation": 0,
          "target": "13-autoclave"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-pediatric-op",
      "name": "Pediatric op",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -2.2663122582799264,
          "pitch": 0.5845719584137221,
          "rotation": 0,
          "target": "10-2nd-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-doctors-room",
      "name": "Doctors Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 2.4592191179814007,
          "pitch": 0.7150951877941694,
          "rotation": 0,
          "target": "10-2nd-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-autoclave",
      "name": "Autoclave",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -2.500180717696736,
          "pitch": 0.32490390886928466,
          "rotation": 0,
          "target": "10-2nd-floor-lobby"
        },
        {
          "yaw": 3.1364648129329353,
          "pitch": 0.35123460817161245,
          "rotation": 0,
          "target": "14-md-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-md-room",
      "name": "Md Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 3.010081287630861,
          "pitch": 0.7623705918437906,
          "rotation": 0,
          "target": "13-autoclave"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
