-- Nutrition diary scaffold for the judge-facing free flow.
-- Stores meal captures, macro estimates, AI processing state, and basic daily goals.

create type meal_type as enum ('breakfast', 'lunch', 'dinner', 'snack');
create type food_entry_status as enum ('analyzing', 'ready', 'needs-review');

create table food_entries (
    id          uuid primary key default gen_random_uuid(),
    user_id     uuid references auth.users(id) on delete cascade not null,
    title       text not null,
    meal_type   meal_type not null default 'snack',
    status      food_entry_status not null default 'analyzing',
    photo_url   text not null default '',
    summary     text not null default '',
    foods       jsonb not null default '[]'::jsonb,
    calories    numeric not null default 0,
    protein     numeric not null default 0,
    carbs       numeric not null default 0,
    fat         numeric not null default 0,
    confidence  integer not null default 0 check (confidence >= 0 and confidence <= 100),
    analyzed_at timestamptz,
    deleted_at  timestamptz,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
);

create table nutrition_goals (
    id          uuid primary key default gen_random_uuid(),
    user_id     uuid references auth.users(id) on delete cascade not null unique,
    calories    integer not null default 2100,
    protein     integer not null default 150,
    carbs       integer not null default 220,
    fat         integer not null default 70,
    streak_days integer not null default 0,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
);

alter table food_entries enable row level security;
alter table nutrition_goals enable row level security;

create policy "Users can read own food entries"
    on food_entries for select using (auth.uid() = user_id and deleted_at is null);

create policy "Users can insert own food entries"
    on food_entries for insert with check (auth.uid() = user_id);

create policy "Users can update own food entries"
    on food_entries for update using (auth.uid() = user_id);

create policy "Users can read own nutrition goals"
    on nutrition_goals for select using (auth.uid() = user_id);

create policy "Users can insert own nutrition goals"
    on nutrition_goals for insert with check (auth.uid() = user_id);

create policy "Users can update own nutrition goals"
    on nutrition_goals for update using (auth.uid() = user_id);

create trigger set_food_entries_updated_at
    before update on food_entries
    for each row execute function set_updated_at();

create trigger set_nutrition_goals_updated_at
    before update on nutrition_goals
    for each row execute function set_updated_at();
