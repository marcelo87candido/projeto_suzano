import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function SuzanoShopping(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>
        <Text style={mascara.titulo}>Suzano Shopping: lazer e serviços no coração da cidade</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/shopping1_tradeBrasil.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>O Shopping da cidade se estabeleceu como um importante centro de lazer, serviços e entretenimento na cidade. Foto(internet): Trade Brasil</Text>
        </View>

        <Text style={mascara.texto}>O Suzano Shopping é um empreendimento amplo e moderno que oferece uma experiência completa, tornando-se um destino para quem busca conveniência e diversão em um só lugar.{"\n"}
        {"\n"}
        Destaques e Atrações o que torna o shopping um ponto de interesse para além das compras.{"\n"} 
        Entretenimento Completo: O local é conhecido pelas suas opções de lazer, incluindo um cinema moderno para os últimos lançamentos, áreas infantis e, um grande diferencial, um boliche para se divertir com a família ou amigos.{"\n"}
        {"\n"}
        Gastronomia Diversificada: A praça de alimentação oferece uma grande variedade de culinárias, sendo um ótimo ponto de parada para almoço ou jantar.{"\n"}
        {"\n"}
        Local de Encontro: Sua localização e estrutura fazem dele um ponto de encontro popular em Suzano para eventos, encontros sociais e conveniência diária.{"\n"}
        {"\n"}
        Informações, detalhes e endereço: 
        R. Sete de Setembro, 555 - Parque Suzano, Suzano - SP, 08673-020{"\n"}
        Horário Geral de Funcionamento: Segunda a Sábado das 10h às 22h aos Domingos das 14h às 20h (lojas){"\n"}      
        Telefone(11) 2500-7940{"\n"}
        Website: suzanoshopping.com.br/{"\n"}

    </Text>
        <View style={mascara.conteinerimg1}><Image source={require('../img/shopping2_tripadvisor.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto(internet): TripAdvisor</Text>
        </View>

    </ScrollView>
    </View>
  )
}