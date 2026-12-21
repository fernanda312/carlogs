-- CarLogs — base de dados (Supabase)
create table if not exists public.site_content (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null, nome text not null, telefone text not null,
  mensagem text, estado text not null default 'Novo',
  created_at timestamptz not null default now()
);
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  nome text not null, telefone text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  de text not null check (de in ('cliente','loja')),
  nome text, texto text not null, lida boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.pagamentos (
  id uuid primary key default gen_random_uuid(),
  telefone text not null, valor numeric not null, descricao text,
  estado text not null default 'pendente', referencia text,
  created_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
alter table public.pedidos enable row level security;
alter table public.clientes enable row level security;
alter table public.chat_messages enable row level security;
alter table public.pagamentos enable row level security;
create policy "leitura publica do conteudo" on public.site_content for select using (true);
create policy "visitante cria pedido" on public.pedidos for insert with check (true);
create policy "visitante cria cliente" on public.clientes for insert with check (true);
create policy "visitante escreve no chat" on public.chat_messages for insert with check (de='cliente');
create policy "leitura do chat" on public.chat_messages for select using (true);
-- Escrita do admin e leitura de pedidos/clientes/pagamentos: apenas utilizadores autenticados.
create policy "admin conteudo" on public.site_content for all to authenticated using (true) with check (true);
create policy "admin pedidos" on public.pedidos for all to authenticated using (true) with check (true);
create policy "admin clientes" on public.clientes for all to authenticated using (true) with check (true);
create policy "admin chat" on public.chat_messages for all to authenticated using (true) with check (true);
create policy "admin pagamentos" on public.pagamentos for all to authenticated using (true) with check (true);
insert into public.site_content (id,data) values (1,'{}'::jsonb) on conflict (id) do nothing;
