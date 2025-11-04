import { Bloc, BlockImg, BlockInput, BlockSecondary, Button, Container, ContainerInput, Content, Form, HeaderBlock, HeadingTitle, Img, Input, Label, Option, Select, TitleImg,} from "./style"
import FotoPerfil from "../assets/ALISSON-MAIOR-e1676149436461.jpg"
import { FormEvent, useState } from "react"
import MenuLateral from "./menu-lateral"

function Index(){

  const [newNome, setNome] = useState('')
  const [newTelefone, setTelefone] = useState('')
  const [newEmail, setEmail] = useState('')
  const [newCep, setCep] = useState('')
  const [newEndereco, setEndereco] = useState('')
  const [newBairro, setBairro] = useState('')
  const [newCidade, setCidade] = useState('')
  const [newEstado, setEstado] = useState('')
  const [newPhp, setPhp] = useState('')

  function HandleSubmit(e: FormEvent){
    e.preventDefault()
    const objeto = {
      nome: newNome,
      telefone: newTelefone,
      email: newEmail,
      cep: newCep,
      endereco: newEndereco,
      bairro: newBairro,
      cidade: newCidade,
      estado: newEstado,
      List: newPhp,
    }
    console.log(objeto)
    setPhp('')
    setEstado('')
    setCidade('')
    setBairro('')
    setEndereco('')
    setCep('')
    setEmail('')
    setTelefone('')
    setNome('') 
  }

  return(

    <Container>    
      <MenuLateral/>
      <Bloc>
        <HeaderBlock>
          <HeadingTitle>DETALHES DO ALUNO</HeadingTitle>
        </HeaderBlock>

        
        <BlockSecondary>
          <BlockImg>
            <TitleImg>
              Foto:
            </TitleImg>
            <Img src={FotoPerfil} alt="" />
          </BlockImg>

          <BlockInput>
            <Form onSubmit={HandleSubmit}>
              <Content className="BlockInputOne">
                <ContainerInput>
                  <Label htmlFor="Nome">Nome:</Label>
                  <Input 
                    className="text"
                    type="text"
                    onChange={(e) => setNome(e.target.value)} 
                    value={newNome}
                  />
                </ContainerInput>
                <ContainerInput className="BlockText">
                  <Label htmlFor="Telefone">Tel:</Label>
                  <Input 
                    className="number"
                    type="number"
                    value={newTelefone}
                    onChange={(e) => setTelefone(e.target.value)} 
                  />
                </ContainerInput>
              </Content>

              <Content className="BlockInputTwo">
                <ContainerInput>
                  <Label htmlFor="email">Email:</Label>
                  <Input 
                    className="email"
                    type="email" 
                    value={newEmail}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </ContainerInput>
                <ContainerInput className="BlockText">
                  <Label htmlFor="list">Curso:</Label>
                  <Select 
                    className="list" 
                    name="plataforma" 
                    value={newPhp} 
                    onChange={(e) => setPhp(e.target.value)}
                    >
                    <Option value="">Escolha um Curso</Option>
                    <Option value="Webdeveloper PHP">Webdeveloper PHP</Option>
                    <Option value="Banco de Dados Mysql">Banco de Dados Mysql</Option>
                    <Option value="Laravel 5">Laravel 5</Option>
                    <Option value="Administração">Administração</Option>
                  </Select>
                </ContainerInput>
              </Content>

              <Content className="BlockInputthree">
                <ContainerInput>
                  <Label htmlFor="cep">Cep:</Label>
                  <Input 
                    className="cep"
                    type="number" 
                    value={newCep}
                    onChange={(e) => setCep(e.target.value)}
                  />
                </ContainerInput>
                <ContainerInput className="BlockEndereco">
                  <Label htmlFor="endereco">Endereço:</Label>
                  <Input 
                    className="endereco"
                    type="text" 
                    value={newEndereco}
                    onChange={(e) => setEndereco(e.target.value)}
                  />
                </ContainerInput>
              </Content>

              <Content className="BlockInputFour">
                <ContainerInput>
                  <Label htmlFor="bairro">Bairro:</Label>
                  <Input 
                    className="bairro"
                    type="text" 
                    value={newBairro}
                    onChange={(e) =>  setBairro(e.target.value)}
                  />
                </ContainerInput>
                <ContainerInput className="BlockCidade">
                  <Label htmlFor="cidade">Cidade:</Label>
                  <Input 
                    className="cidade"
                    type="text" 
                    value={newCidade}
                    onChange={(e) =>  setCidade(e.target.value)}
                  />
                </ContainerInput>
                <ContainerInput className="BlockEstado">
                  <Label htmlFor="estados">Estados:</Label>
                  <Input 
                    className="estado"
                    type="text" 
                    value={newEstado}
                    onChange={(e) => setEstado(e.target.value)}
                  />
                </ContainerInput>
              </Content>
              <Button type="submit">ATUALIZAR</Button>
            </Form>
          </BlockInput>
        </BlockSecondary>
  
      </Bloc>
    </Container>
  )
}
export default Index 






















































