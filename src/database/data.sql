CREATE Table users (
    id serial PRIMARY KEY,
    username VARCHAR(255) not null,
    password VARCHAR(255) not null,
    avatar text not null
);

CREATE Table files (
    id serial PRIMARY KEY not null,
    title VARCHAR(255) not null,
    file_name VARCHAR(255) not null,
    size integer not null,
    user_id int REFERENCES users(id) on delete CASCADE,
    created_at TIMESTAMP default(CURRENT_TIMESTAMP)
);

