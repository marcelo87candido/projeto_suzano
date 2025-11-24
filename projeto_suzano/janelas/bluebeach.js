import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function BlueBeach(){
  return(
    <View style={mascara.fundo}>

    <ScrollView vertical>
        <Text style={mascara.titulo}>Blue Beach Suzano, mergulhe na aventura!</Text>
         <View style={mascara.conteinerimg1}><Image source={require('../img/bluebeach1.jpeg')} style={mascara.fig1}/>
        <Text style={mascara.legenda}>Descubra o Blue Beach Suzano, o clube que é o seu passaporte para a diversão e o relaxamento sem sair da cidade! Foto: TripAdvisor</Text>{"\n"}
        </View>
        {"\n"}

      <Text style={mascara.texto}>O Blue Beach Suzano nasceu de um sonho que se materializou em outubro de 2019. No ano seguinte, em março de 2020 iniciamos oficialmente nosso processo de mudança. Depois de 40 anos, o tradicional Tênis Clube de Suzano passou a ser oficialmente o Blue Beach Suzano.{"\n"}
{"\n"}
Cercado de uma enorme área verde cheia de muita diversão, nosso novo parque já conta com mais de 40 mil metros quadrados e com vários projetos de ampliações em execução para muito em breve ser referência de parque aquático infantil no Brasil.{"\n"}
{"\n"}
Parte dessas mudanças se faz por nossa forma de conduzir o negócio. Uma gestão focada na qualidade dos serviços prestados, satisfação dos clientes, retorno sobre os investimentos das partes interessadas, inovação e melhoria da empresa.{"\n"}
{"\n"}
Mas apesar dos desafios constantes, nossa maior satisfação sempre será fazer você e sua família ter um dia muito mais feliz. Venha se divertir!{"\n"}
{"\n"}
Blue Beach Suzano: Seu Refúgio de Lazer Perfeito!
Pronto para dar um upgrade no seu dia?{"\n"} 
{"\n"}
Descubra o Blue Beach Suzano, o clube que é o seu passaporte para a diversão e o relaxamento sem sair da cidade! Esqueça a estrada e venha curtir o melhor do lazer completo, a poucos minutos de você.{"\n"}
{"\n"}
O que você encontra por aqui?
Piscinas Espetaculares: Deixe o calor para trás! Temos piscinas para todas as idades, com toboáguas emocionantes e áreas de descanso tranquilas.{"\n"}
{"\n"}
Esportes e Aventura: Quadras poliesportivas, campo de futebol society e espaços para manter o corpo em movimento. A adrenalina te espera!{"\n"}
{"\n"}
Gastronomia Deliciosa: Lanchonetes e restaurantes com um cardápio variado para matar a fome e a sede depois de tanta diversão.{"\n"}
{"\n"}
Eventos e Shows: Fique ligado na nossa programação! O Blue Beach sempre traz atrações incríveis para tornar seu final de semana inesquecível.{"\n"}
{"\n"}
Área Kids Segura: Espaço dedicado e monitorado para a alegria da criançada, permitindo que os pais relaxem sem preocupações.{"\n"}
{"\n"}
      </Text>
         <View style={mascara.conteinerimg1}><Image source={require('../img/bluebeach2.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto: TripAdvisor</Text>
         </View>

    </ScrollView>
    </View>
        
  );
}