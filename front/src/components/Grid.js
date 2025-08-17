import styled from "styled-components";
import {FaTrash, FaEdit} from "react-icons/fa";
import {toast} from "react-toastify";
import axios from "axios";

const Table = styled.table`
    width: 100%;
    padding: 20px;
    background-color: #fff;
    box-shadow: 0 0 5px #ccc;
    border-radius: 5px;
    max-width: 800px;
    margin: 20px auto;
    word-break: break-all;
`;

export const Tr = styled.tr``;
export const Thead = styled.thead``;
export const Th = styled.th`
    text-align: start;
    border-bottom: inset;
    padding-bottom: 5px;

    @media (max-width: 500px) {
        ${(props) => props.onlyweb && "display: none;"}
    }

`;

export const Tbody = styled.tbody``;

export const Td = styled.td`
    padding-top: 15px;
    text-align: ${(props) => props.alignCenter ? "center" : "start"};
    width: ${(props) => props.onlyweb && "auto"};

    @media (width: 500px) {
        ${(props) => props.onlyweb && "display: none;"}
    }
`;

const Grid = ({users, setUsers, setOnEdit}) => {
    const handleDelete = async (id) => {
        await axios.delete("http://localhost:8800/" + id).then(
            ({data}) => {
                const newArray = users.filter((user) => user.id_user !== id);
                setUsers(newArray);
                toast.success(data);
            }
        ).catch((error) => {
            toast.error(error.response?.data);
        });

        setOnEdit(null);
    };

    const handleEdit = (item) => {
        setOnEdit(item);
    };

    return(
        <Table>
            <Thead>
                <Tr>
                    <Th>Nome</Th>
                    <Th>E-mail</Th>
                    <Th onlyweb>Fone</Th>
                    <Th></Th>
                    <Th></Th>
                </Tr>
            </Thead>
            <Tbody>
                {users.map((item, i) => 
                    <Tr key={i}>
                        <Td width="30%" >{item.nome}</Td>
                        <Td width="30%" >{item.email}</Td>
                        <Td onlyweb width="20%" >{item.fone}</Td>
                        <Td alignCenter width="5%">
                            <FaEdit onClick={() => {handleEdit(item)}}></FaEdit>
                        </Td>
                        <Td alignCenter width="5%">
                            <FaTrash onClick={() => {handleDelete(item.id_user)}}></FaTrash>
                        </Td>
                    </Tr>
                )}
            </Tbody>
        </Table>

    );
};

export default Grid;