import {StyleSheet} from 'react-native';

const mascara = StyleSheet.create({
  fundo: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#cfd4d6',
    padding: 8,    
  },
  titulohome: {
    margin: 24,
    backgroundColor:"#00d7e2",
    shadowColor:"#000",
    shadowOpacity:2.4,
    shadowRadius:8,
    fontFamily:'roboto',
    letterSpacing: 1,
    fontSize: 30,
    fontWeight: 'bold',    
    textAlign: 'center',
    paddingTop:10,
    paddingBottom:10,
    paddingHorizontal:20,
    borderBottomLeftRadius:30,
    borderBottomRightRadius:30,
    elevation:5,
  },
  titulo: {
    margin: 24,
    fontFamily:'roboto',
    fontSize: 25,
    color:'#081338',
    fontWeight: 'bold',    
    textAlign: 'center',
    padding:0,
    marginTop:10,    
  },
  conteinerimg1:{
    width:'100%',
    marginTop:-35,
  },
  fig1:{
    width:350,
    height:250,   
    borderRadius:12,
    alignSelf: 'center',
    marginVertical:20,
    padding:0,
    overflow:"hidden",   
    resizeMode:'contain', //cover - contain - stretch
  },
  texto:{
    fontSize:16,
    fontFamily: 'Roboto',
    textAlign:"justify",
    lineHeight: 24,
    padding: 0,

  },
    fig2:{
    width:200,
    height:200,
    borderRadius:12,
    alignSelf: 'center',    
    marginVertical:20,
    padding:8,
    overflow:"hidden",   
    resizeMode:'contain',  //cover - contain - stretch
  },
    fig3:{
    width:350,
    height:250,   
    borderRadius:12,
    alignSelf: 'center',
    marginVertical:20,
    resizeMode:'contain', //cover - contain - stretch
  },
  legenda:{
    marginTop:-20,
    fontSize:14,
    fontFamily: 'Roboto',
    fontStyle:"italic",
    color: "#666",
    textAlign: "center",
  },
});
export default mascara;