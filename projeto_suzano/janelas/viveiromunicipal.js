import{View, Text, Image, ScrollView} from 'react-native';
import mascara from '../css/estilo';

export default function ViveiroMunicipal(){
  return(
    <View style={mascara.fundo}>
    <ScrollView vertical>

        <Text style={mascara.titulo}>Viveiro Municipal Tomoe Uemura: O coração verde de Suzano</Text>

        <View style={mascara.conteinerimg1}><Image source={require('../img/viveiro2.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>O Viveiro Municipal Tomoe Uemura está intimamente ligado à identidade de Suzano como a "Cidade das Flores". Foto(internet): TripAdvisor</Text>

        </View>

        <Text style={mascara.texto}>O Viveiro Municipal, batizado em homenagem a Tomoe Uemura, é um verdadeiro refúgio de fauna e flora, atuando na produção, doação de mudas e educação ambiental. O local serve como ponto de apoio para o projeto "Suzano Mais Bonita", que visa embelezar a cidade com flores e árvores.{"\n"}
        {"\n"}
        Destaques e Serviços - Produção e Doação de Mudas: O viveiro cultiva diversas espécies de flores e árvores, muitas das quais são nativas da região. As mudas são frequentemente doadas à população, que é incentivada a cultivá-las em suas casas ou em praças comunitárias, reforçando o cuidado com o meio ambiente.{"\n"}
        {"\n"}
        "Disk Árvore": Um serviço importante oferecido pelo viveiro, que permite aos moradores solicitar o plantio de mudas em frente às suas residências ou em calçadas, após uma análise técnica para determinar a espécie mais adequada para o local.{"\n"}
        {"\n"}
        Orquidário: Recentemente inaugurado, o orquidário oferece um novo espaço de contemplação, além de sediar atividades como cursos e oficinas de jardinagem.{"\n"}
        {"\n"}
        Jardim da Paz: Um espaço projetado para reflexão e contemplação da natureza, com caminhos floridos e árvores da espécie sakura (cerejeira), que possui um grande valor cultural japonês.{"\n"}
        {"\n"}
        Play Pet: Anexo ao viveiro, é uma área construída e dedicada ao lazer, exercícios e adestramento de cães e gatos, estimulando o cuidado animal.{"\n"}
        {"\n"}
        Educação Ambiental: O viveiro promove atividades e excursões escolares com foco na conscientização ambiental e sustentabilidade.{"\n"}
        {"\n"}
        Informações:{"\n"}
        Endereço: Av. Sen. Roberto Símonsen, 340 - Jardim Imperador, Suzano - SP, 08673-270{"\n"}
        Localização: Fica na mesma área do Parque Municipal Max Feffer.{"\n"}
        Horário de Funcionamento: Todos os dias das 08h00 às 17h00{"\n"}
        Telefone:(11) 4749-3943{"\n"}
        {"\n"}

    </Text>
        <View style={mascara.conteinerimg1}><Image source={require('../img/viveiro-municipal1.jpeg')} style={mascara.fig3}/>
        <Text style={mascara.legenda}>Foto(internet): TripAdvisor</Text>
        </View>

    </ScrollView>
    </View>
  )
}