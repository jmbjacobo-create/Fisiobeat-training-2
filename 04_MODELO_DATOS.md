# Modelo de datos recomendado

## State global localStorage
```json
{
  "version": "2026.06.22.7",
  "clients": [],
  "exercises": [],
  "workouts": [],
  "templates": [],
  "settings": {}
}
```

## Client
```json
{
  "id": "client_xxx",
  "name": "Pepe",
  "email": "",
  "phone": "",
  "pin": "1234",
  "active": true,
  "createdAt": "2026-06-22T10:00:00.000Z"
}
```

## Exercise
```json
{
  "id": "ex_xxx",
  "name": "Sentadilla",
  "category": "Fuerza",
  "instructions": "5 series de 5 repeticiones...",
  "youtubeUrl": "https://youtu.be/...",
  "createdAt": "2026-06-22T10:00:00.000Z"
}
```

## Workout
```json
{
  "id": "workout_xxx",
  "clientId": "client_xxx",
  "date": "2026-06-22",
  "blocks": {
    "warmup": {
      "notes": "3 rondas suaves de movilidad y activación.",
      "items": []
    },
    "strength": {
      "notes": "Subir carga progresiva sin dolor.",
      "items": []
    },
    "wod": {
      "notes": "AMRAP 12': 10 burpees, 15 wall balls, 200 m run.",
      "items": []
    }
  },
  "createdAt": "2026-06-22T10:00:00.000Z",
  "updatedAt": "2026-06-22T10:00:00.000Z"
}
```

## Block item
```json
{
  "uid": "item_xxx",
  "id": "ex_xxx",
  "name": "Sentadilla",
  "category": "Fuerza",
  "instructions": "5x5 descanso 2 min",
  "youtubeUrl": "https://youtu.be/..."
}
```

## Template
```json
{
  "id": "tpl_xxx",
  "name": "Full body básico",
  "blocks": {
    "warmup": {},
    "strength": {},
    "wod": {}
  },
  "createdAt": "2026-06-22T10:00:00.000Z"
}
```

## Client payload dentro del enlace
```json
{
  "payloadVersion": 1,
  "generatedAt": "2026-06-22T10:00:00.000Z",
  "client": {
    "name": "Pepe"
  },
  "pinCheck": "...",
  "workouts": []
}
```

