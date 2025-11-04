import styled from 'styled-components';


export const Container = styled.div`
 display: flex;
 gap: 5rem;
`

export const Conten = styled.div`
    :hover{
    width: 16rem;
    background: #131c46;
    transition: .2s;
  }
`

export const BlueBlock = styled.div`
  background: #131c46;
  width: 3rem;
  height: 100vh;
  overflow: hidden;
`
export const BlockAbsolute = styled.div`
  background: none;
  width: 0;
  width: 100%;
`


export const TitleHeaderBlue = styled.p`
  text-align: center;
  width: 16rem;
  color: white;
  background: none;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  font-size: 34px;
  letter-spacing: 2px;
  `

export const BlockIcones = styled.div`
  background: none;
  width: 15rem;
  height: 50vh;
  margin-top: 1rem;
  cursor: pointer;
  :hover{
    border-left: 5px solid #3b8eed;;
    background: #0a2642;
  }
`
export const BlockHome = styled.div`
  display: flex;
  background: none;
  gap: 6%;
  width: 15.6rem;
  height: 19%;
  border-bottom: 1px solid #151515;
  border-top: 1px solid #151515;
  :hover{
    border-left: none;
  }
`
export const IconeHome = styled.i`
  background: none;
  color: #3b8eed;
  font-size: 20px;
  margin-left: 0.8rem;
  margin-top: 10%;
 

`
export const TitleHome = styled.p`
  color: white;
  background: none;
  margin-top: 11.6%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
`

export const BlockBook = styled.div`
  display: flex;
  background: none;
  gap: 6%;
  width: 15.6rem;
  height: 19%;
  border-bottom: 1px solid #151515;
  :hover{
    border-left: none;
  }

`
export const IconeBook = styled.i`
  background: none;
  color: #3b8eed;
  font-size: 20px;
  margin-left: 0.8rem;
  margin-top: 10%;

`
export const TitleBoook = styled.p`
  color: white;
  background: none;
  margin-top: 11%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;

`
export const BlockPerson = styled.div`
  display: flex;
  background: none;
  gap: 6%;
  width: 15.6rem;
  height: 19%;
  border-bottom: 1px solid #151515;
  :hover{
    border-left: none;
  }

`
export const IconePerson = styled.i`
  background: none;
  color: #3b8eed;
  font-size: 20px;
  margin-left: 0.8rem;
  margin-top: 10%;

`
export const TitlePerson = styled.p`
  color: white;
  background: none;
  margin-top: 11.5%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;

`
export const BlockSearch = styled.div`
  display: flex;
  background: none;
  gap: 6%;
  width: 15.6rem;
  height: 19%;
  border-bottom: 1px solid #151515;
  :hover{
    border-left: none;
  }

`
export const IconeSearch = styled.i`
  background: none;
  color: #3b8eed;
  font-size: 20px;
  margin-left: 0.8rem;
  margin-top: 10%;

`
export const TitleSearch = styled.p`
  color: white;
  background: none;
  margin-top: 12.1%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;

`

export const BlockArrow = styled.div`
  display: flex;
  background: none;
  gap: 6%;
  width: 15.6rem;
  height: 19%;
  :hover{
    border-left: none;
  }

`
export const IconeArrow = styled.i`
  background: none;
  color: #3b8eed;
  font-size: 20px;
  margin-left: 0.8rem;
  margin-top: 10%;

`
export const TitleArrow = styled.p`
  color: white;
  background: none;
  margin-top: 11.5%;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
`

export const Bloc = styled.div`
  
`
export const HeaderBlock = styled.div`
  border-bottom: solid 1px #eeeeee;
  width: 72rem;
  margin-top: 5.5rem;
`
export const HeadingTitle = styled.p`
  font-size: 24px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  color: #404040;
  font-weight: 300;
  letter-spacing: 2px;
  padding-bottom: 1%;
`

export const BlockSecondary = styled.div`
  display: flex;

` 

export const BlockImg = styled.div`
  margin-top: 2%;

`
export const TitleImg = styled.p`
 font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
 font-weight: 250;
 font-size: 15px;
 color: black;

`
export const Img = styled.img`
  width: 170px;
`


export const BlockInput = styled.div`


`

export const Form = styled.form`
  margin-top: 4%;
  margin-left: 5rem;
`
export const Content = styled.div`
  display: flex;
  &.BlockInputOne{

  }

  &.BlockInputTwo {
    margin-top: 1rem;
  }

  &.BlockInputthree{
    margin-top: 3rem;
  }

  &.BlockInputFour{
    margin-top: 1rem;
  }

`

export const Select = styled.select`
  background: white;
  border: none;
  border-radius: 5px;
  border-bottom: 1px solid #cccccc;
  border-top: 1px solid #cccccc;
  border-left: 1px solid #cccccc;
  border-right: 1px solid #cccccc;
  &.list{
    height: 1.4rem;
    padding-left: 50%;
  }

`
export const Option = styled.option`


`

export const Label = styled.label`
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  font-weight: 300;
  font-size: 14px;
`
export const ContainerInput = styled.div`
  width: 20px;

  &.BlockText{
    margin-left: 76%;
  }

  &.BlockEndereco{
    margin-left: 40.5%;
  }
  
  &.BlockCidade{
      margin-left: 17.8rem;
  }

  &.BlockEstado{
    margin-left: 9.7rem;
  }
`

export const Input = styled.input`
  background: white;
  border: none;
  border-radius: 5px;
  border-bottom: 1px solid #cccccc;
  border-top: 1px solid #cccccc;
  border-left: 1px solid #cccccc;
  border-right: 1px solid #cccccc;

  &.text{
    width: 23rem;
    height: 1.4rem;
    padding-left: 50%;
  }

  &.number{
    height: 1.4rem;
    padding-left: 50%;
  }

  &.email{
    width: 23rem;
    height: 1.4rem;
    padding-left: 50%;
  }


  &.cep{
    width: 12rem;
    height: 1.4rem;
    padding-left: 50%;
  }

  &.endereco{
    width: 30rem;
    height: 1.4rem;
    padding-left: 50%;
  }

  &.bairro{
    width: 17rem;
    height: 1.4rem;
    padding-left: 50%;
  }
  
  &.cidade{
    height: 1.4rem;
    padding-left: 50%;
  }

  &.estado{
    height: 1.4rem;
    padding-left: 50%;
  }
`
export const Button = styled.button`
  margin-top: 1rem;
  width: 23%;
  height: 2.4rem;
  border: none;
  border-radius: 5px;
  background: #139ADB;
  color: white;
  font-weight: 800;
  letter-spacing: 1px;
`