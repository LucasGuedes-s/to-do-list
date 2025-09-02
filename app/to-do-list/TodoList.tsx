import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { AiOutlineCheck } from "react-icons/ai";
import NavBar from "./NavBar";

interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  criadoPor: string;
  criadoEm: string;
  concluida: boolean;
  prioridade: "alta" | "media" | "baixa";
}

export const ListaTarefas: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([
    {
      id: 1,
      titulo: "Planejar reunião semanal",
      descricao: "Definir pauta e participantes da próxima reunião",
      criadoPor: "Lucas Guedes",
      criadoEm: "01/08/2023",
      concluida: false,
      prioridade: "alta",
    },
  ]);

  const [novaTarefa, setNovaTarefa] = useState({ titulo: "", descricao: "" });
  const [modalAberto, setModalAberto] = useState(false);

  const adicionarTarefa = () => {
    if (!novaTarefa.titulo) return;
    const proximoId = tarefas.length ? tarefas[tarefas.length - 1].id + 1 : 1;
    setTarefas([
      ...tarefas,
      {
        id: proximoId,
        titulo: novaTarefa.titulo,
        descricao: novaTarefa.descricao,
        criadoPor: "Lucas Guedes",
        criadoEm: new Date().toLocaleDateString(),
        concluida: false,
        prioridade: "alta",
      },
    ]);
    setNovaTarefa({ titulo: "", descricao: "" });
    setModalAberto(false);
  };

  const alternarConclusao = (id: number) => {
    setTarefas(
      tarefas.map(tarefa =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  };

  const removerTarefa = (id: number) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const corPrioridade = (prioridade: Tarefa["prioridade"]) => {
    switch (prioridade) {
      case "alta":
        return "bg-red-500";
      case "media":
        return "bg-yellow-400";
      case "baixa":
        return "bg-green-400";
      default:
        return "";
    }
  };

  return (
    <div>
      <NavBar />
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between items-center mb-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Tasks</h1>

          <button
            onClick={() => setModalAberto(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition mb-6"
          >
            + Nova tarefa
          </button>
        </div>
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left py-3 px-4">Prioridade / Título</th>
                <th className="text-left py-3 px-4">Descrição</th>
                <th className="text-left py-3 px-4">Criado por</th>
                <th className="text-left py-3 px-4">Criado em</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {tarefas.map(tarefa => (
                <tr key={tarefa.id} className={`border-b ${tarefa.concluida ? "bg-green-50" : "bg-white"}`}>
                  <td className="py-3 px-4 flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${corPrioridade(tarefa.prioridade)}`}></span>
                    <span className={`${tarefa.concluida ? "line-through text-gray-400" : ""}`}>
                      {tarefa.titulo}
                    </span>
                  </td>
                  <td className={`${tarefa.concluida ? "line-through text-gray-400" : ""} py-3 px-4`}>
                    {tarefa.descricao}
                  </td>
                  <td className="py-3 px-4">{tarefa.criadoPor}</td>
                  <td className="py-3 px-4">{tarefa.criadoEm}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => alternarConclusao(tarefa.id)}
                      className="p-1 hover:bg-green-100 rounded"
                    >
                      {tarefa.concluida ? (
                        <AiOutlineCheck className="text-green-600" />
                      ) : (
                        <AiOutlineCheck className="text-gray-300" />
                      )}
                    </button>
                    <button className="p-1 hover:bg-blue-100 rounded">
                      <FiEdit className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => removerTarefa(tarefa.id)}
                      className="p-1 hover:bg-red-100 rounded"
                    >
                      <FiTrash2 className="text-red-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {modalAberto && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Adicionar Tarefa</h2>
              <input
                type="text"
                placeholder="Título"
                className="border rounded-lg px-4 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={novaTarefa.titulo}
                onChange={(e) => setNovaTarefa({ ...novaTarefa, titulo: e.target.value })}
              />
              <input
                type="text"
                placeholder="Descrição"
                className="border rounded-lg px-4 py-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={novaTarefa.descricao}
                onChange={(e) => setNovaTarefa({ ...novaTarefa, descricao: e.target.value })}
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 rounded-lg border hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  onClick={adicionarTarefa}
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    
    </div>
  );
};

export default ListaTarefas;
