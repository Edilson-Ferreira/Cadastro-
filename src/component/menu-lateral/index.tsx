import { Conten, BlueBlock, TitleHeaderBlue, BlockAbsolute, BlockIcones, BlockHome, IconeHome, TitleHome, BlockBook, IconeBook, TitleBoook, BlockPerson, IconePerson, TitlePerson, BlockSearch, IconeSearch, TitleSearch, BlockArrow, IconeArrow, TitleArrow } from "./style";

function MenuLateral(){
  return(
    <Conten>
    <BlueBlock>
          <TitleHeaderBlue>SISTEMA ESCOLAR</TitleHeaderBlue>
       
    
    <BlockAbsolute>
      <BlockIcones>
        <BlockHome>
          <IconeHome className="bi bi-house-door-fill"></IconeHome>
          <TitleHome>HOME</TitleHome>
        </BlockHome>
        <BlockBook>
          <IconeBook className="bi bi-book"></IconeBook>
          <TitleBoook>NOVO CURSO</TitleBoook>
        </BlockBook>
        <BlockPerson>
          <IconePerson className="bi bi-person-fill"></IconePerson>
          <TitlePerson>NOVO ALUNO</TitlePerson>
        </BlockPerson>
        <BlockSearch>
          <IconeSearch className="bi bi-search"></IconeSearch>
          <TitleSearch>BUSCAR ALUNO</TitleSearch>
        </BlockSearch>
        <BlockArrow>
          <IconeArrow className="bi bi-box-arrow-right"></IconeArrow>
          <TitleArrow>SAIR</TitleArrow>
        </BlockArrow>



        
      </BlockIcones>
    </BlockAbsolute>
    </BlueBlock>
    </Conten>

  )
}
export default MenuLateral