import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function PavilhaoDaCulturaAfro(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>

        <Text style={mascara.titulo}>Pavilhão Zumbi dos Palmares: Celebração da Cultura Afro-Brasileira</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/museuafro1_miguel_camara_mun_maua.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>O pavilhão é um importante centro de cultura e memória que leva o nome de uma das maiores figuras de resistência negra do Brasil, Zumbi dos Palmares. Foto(internet): Miguel - Câmara Municipal de Mauá</Text>
        </View>
        
        <Text style={mascara.texto}>{"\n"}Localização e Função - Onde Fica: O pavilhão está convenientemente localizado dentro do Parque Municipal Max Feffer (Avenida Senador Roberto Simonsen, 90 – Jardim Imperador).{"\n"}
{"\n"}
Importância: Sua função principal é servir como um palco coberto e um espaço multiuso para a promoção de eventos culturais, artísticos e educacionais, com foco na valorização da história e das manifestações afro-brasileiras.{"\n"}
{"\n"}
O que acontece no Pavilhão:{"\n"}
O espaço é dinâmico e sedia uma grande variedade de atividades promovidas pela Secretaria de Cultura de Suzano, entre elas:{"\n"}
Eventos Culturais: Recebe shows, festivais de música (como o "Rock no Parque", por exemplo), apresentações de dança, teatro e rodas de capoeira.{"\n"}
{"\n"}
Feiras e Exposições: É um local comum para a realização de feiras de artesanato, gastronomia e exposições temáticas.{"\n"}
{"\n"}
Atividades Cívicas e Educacionais: Serve como ponto de encontro para celebrações de datas importantes, debates, palestras e workshops ligados à história e à cultura afro-brasileira.{"\n"}
{"\n"}
Ao visitar o Parque Max Feffer, o Pavilhão Zumbi dos Palmares oferece uma excelente oportunidade para o visitante entrar em contato com a diversidade cultural da cidade e prestigiar o trabalho de artistas locais.{"\n"}

    </Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/museuafro2_marcoaureliosan.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto(internet): Marco Aurélio San</Text>
        </View>

    </ScrollView>    
    </View>
  )
}