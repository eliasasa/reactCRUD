import {db} from '../db.js';

export const getUsers = (_, res) => {
  const q = "SELECT * FROM usuario;";
  
  db.query(q, (err, data) => {
    return err ? res.json(err) : res.status(200).json(data); 
  });
};

export const addUser = (req, res) => {
  const q = "INSERT INTO usuario(`nome`, `email`, `fone`, `data_nascimento`) VALUES (?)";

  const values = [
    req.body.nome,
    req.body.email,
    req.body.fone,
    req.body.data_nascimento
  ];

  db.query(q, [values], (err) => {
    return err ? res.json(err) : res.status(200).json('Usuário criado com sucesso.');
  })
};

export const updateUser = (req, res) => {
  const q = "UPDATE usuario SET `nome` = ?, `email` = ?, `fone` = ?, `data_nascimento` = ? WHERE `id_user` = ? ";

  const values = [
    req.body.nome,
    req.body.email,
    req.body.fone,
    req.body.data_nascimento  
  ];

  db.query(q, [...values, req.params.id], (err) => {
    return err ? res.json(err) : res.status(200).json('Usuário atualizado com sucesso.');
  })
};

export const deleteUser = (req, res) => {
  const q = "DELETE FROM usuario WHERE id_user = ?";

  db.query(q, [req.params.id], (err) => {
    return err ? res.json(err) : res.status(200).json('Usuário deletado com sucesso.');
  })
}