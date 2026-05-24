# VanConecta 🚐

Plataforma web para monitoramento e comunicação no transporte escolar.

## 📌 Objetivo
Permitir que pais e responsáveis acompanhem em tempo real:
- Trajeto das vans escolares
- Check-in dos alunos via QR Code
- Notificações automáticas
- Status das rotas

## 🧱 Estrutura do Projeto

### Backend
- Node.js + Express
- SQLite (ou MySQL futuro)
- API REST
- Controle de alunos, motoristas, rotas e check-ins

### Frontend
- ReactJS
- Componentes reutilizáveis
- Rotas com React Router
- Dashboard com simulação de tracking

## 🚀 Como rodar o projeto

### Backend
cd backend  
npm install  
npm run dev  

### Frontend
cd frontend  
npm install  
npm start  

## 📖 Descrição do Projeto

O VanConecta é uma plataforma web desenvolvida para melhorar a segurança, comunicação e monitoramento do transporte escolar. A solução permite que pais e responsáveis acompanhem em tempo real o trajeto das vans escolares, recebam notificações automáticas e visualizem o registro de presença dos alunos através de check-in com QR Code. O sistema foi desenvolvido a partir das necessidades identificadas junto à empresa parceira VanSegura Transportes, localizada em Embu das Artes – SP, com foco em aumentar a transparência, organização e segurança no transporte escolar.

O projeto foi construído utilizando uma arquitetura full stack, com backend em Node.js e Express, utilizando SQLite como banco de dados para armazenamento das informações de alunos, motoristas, rotas e registros de check-in. A API segue o padrão REST, permitindo comunicação estruturada entre o frontend e o backend. Já o frontend foi desenvolvido em ReactJS, com componentes reutilizáveis, páginas organizadas e navegação baseada em React Router, proporcionando uma interface responsiva e intuitiva para os usuários.

A plataforma conta com funcionalidades como login simples (simulado), cadastro e listagem de alunos e motoristas, criação e visualização de rotas, registro de check-in dos alunos via QR Code (simulado), envio de notificações e monitoramento do status das rotas em tempo real de forma simulada. Além disso, o sistema foi projetado para permitir futuras integrações com APIs externas, serviços de localização em tempo real e tecnologias de Internet das Coisas (IoT), ampliando seu potencial de evolução.

A estrutura do projeto está organizada em duas partes principais: o backend, responsável pela lógica de negócio, controle de dados e API, e o frontend, responsável pela interface do usuário e experiência de navegação. O backend utiliza Express, SQLite e serviços auxiliares para QR Code, notificações e simulação de tracking. O frontend utiliza ReactJS, hooks personalizados, context API para autenticação e serviços centralizados para comunicação com a API.

O VanConecta foi desenvolvido como um projeto acadêmico com foco em aprendizado prático de tecnologias modernas de desenvolvimento web, integração de sistemas, banco de dados e arquitetura de software. Ele também explora conceitos de usabilidade, experiência do usuário e simulação de sistemas em tempo real, aproximando o projeto de um cenário real de aplicação.

## 🛠 Tecnologias utilizadas
Node.js  
Express  
ReactJS  
JavaScript  
SQLite  
HTML  
CSS  
APIs REST  

## 📊 Status do projeto
Projeto em desenvolvimento (MVP funcional com simulações de tempo real, pronto para evolução futura com integrações reais de GPS e notificações).

## 👤 Autor
Marcela Barros Lima  
Projeto acadêmico desenvolvido para fins educacionais (UNIVESP)
