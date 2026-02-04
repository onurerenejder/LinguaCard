# LinguaCard - Project Structure

```
lingua-card/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── firebase.js          # Firebase Admin SDK configuration
│   │   ├── controllers/
│   │   │   ├── wordsController.js   # Words CRUD operations
│   │   │   └── notesController.js   # Notes CRUD operations
│   │   ├── routes/
│   │   │   ├── words.js             # Words API routes
│   │   │   └── notes.js             # Notes API routes
│   │   ├── middleware/
│   │   │   └── errorHandler.js      # Error handling middleware
│   │   ├── services/
│   │   │   ├── wordsService.js      # Words business logic
│   │   │   └── notesService.js      # Notes business logic
│   │   └── server.js                # Express server setup
│   ├── .env.example                 # Environment variables template
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── (images, icons)
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Toast.jsx
│   │   │   │   └── LoadingSpinner.jsx
│   │   │   ├── vocabulary/
│   │   │   │   ├── WordCard.jsx
│   │   │   │   ├── WordInputForm.jsx
│   │   │   │   └── LearnedWordsList.jsx
│   │   │   └── notebook/
│   │   │       ├── NoteCard.jsx
│   │   │       ├── NoteForm.jsx
│   │   │       └── NotesList.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Learning.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Notebook.jsx
│   │   ├── hooks/
│   │   │   ├── useWords.js          # Custom hook for words
│   │   │   ├── useNotes.js          # Custom hook for notes
│   │   │   └── useToast.js          # Toast notification hook
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance configuration
│   │   │   ├── wordsService.js      # Words API calls
│   │   │   └── notesService.js      # Notes API calls
│   │   ├── utils/
│   │   │   └── constants.js         # App constants
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── DATABASE_SCHEMA.md
```

## Key Principles:
- **Separation of Concerns**: Services handle business logic, controllers handle HTTP, components handle UI
- **Reusability**: Common components in `components/common/`
- **Scalability**: Modular structure allows easy feature additions
- **Clean Code**: Single Responsibility Principle, descriptive naming
