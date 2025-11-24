import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function CasaraodaMemoria(){
  return(
    <View style={mascara.fundo}>
        <ScrollView vertical>
        <Text style={mascara.titulo}>Casarão da Memória: Onde a história de Suzano ganha vida!</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/casaraodamemoria.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>O Casarão da Memória é acessível, conta com elevador e fica pertinho da estação de trem. Foto: TripAdvisor</Text>
        </View>


        <Text style={mascara.texto}>
Visite a casa que guarda a alma da cidade!{"\n"}
{"\n"}
Localizado no coração de Suzano, o Casarão da Memória "Antônio Marques Figueira" é um edifício centenário que foi a primeira construção desse tipo na região e hoje funciona como um vibrante museu. É o seu destino perfeito para desvendar a história de Suzano, desde a sua fundação até os dias atuais.{"\n"}
{"\n"}
O que explorar por lá?{"\n"}
Viagem no Tempo: Passeie pelas 7 salas temáticas repletas de objetos, fotos e documentos históricos que narram a trajetória de Suzano e de seus importantes imigrantes.{"\n"}
{"\n"}
Memória Viva: Assista a depoimentos emocionantes dos moradores mais antigos na Sala Memória Viva, preservando as histórias de família e as origens da comunidade.{"\n"}
{"\n"}
Cultura e Eventos: O Casarão é um polo cultural! Fique de olho na agenda para peças de teatro, como "As Memórias da Casa", oficinas de bordado, festivais temáticos e feiras de artesanato local.{"\n"}
{"\n"}
Experiência Gastronômica: Participe dos almoços temáticos, como a tradicional Macarronada Italiana (geralmente às quintas-feiras) e o Almoço Japonês (em datas específicas).{"\n"}
{"\n"}
O Casarão da Memória é acessível, conta com elevador e fica pertinho da estação de trem.{"\n"}
{"\n"}
        </Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/casaraodamemoria2.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>Foto: TripAdvisor</Text>
        </View>
    </ScrollView>
    </View>
  )
}