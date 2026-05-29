'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [mensagem, setMensagem] = useState('Conectando com a API...');
  const [cor, setCor] = useState('text-yellow-500');

  useEffect(() => {
    // Aqui o React bate na porta do seu Back-end em Python!
    fetch('http://localhost:8000/')
      .then((res) => res.json())
      .then((data) => {
        setMensagem('API FESF-SUS Funcional e Conectada!');
        setCor('text-green-500'); // Fica verde se der certo!
      })
      .catch((err) => {
        setMensagem('Erro de conexão com o Back-end.');
        setCor('text-red-500'); // Fica vermelho se falhar
      });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white font-sans">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-xl text-center border border-gray-700">
        <h1 className="text-4xl font-bold mb-6">Processo Seletivo FESF-SUS</h1>
        <p className="text-lg mb-2">Status da Integração Front-end x Back-end:</p>
        
        {/* Aqui a mágica da cor acontece */}
        <p className={`text-2xl font-extrabold ${cor}`}>
          {mensagem}
        </p>
      </div>
    </main>
  );
}