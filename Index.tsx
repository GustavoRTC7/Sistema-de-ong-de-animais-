import { Hero } from "@/components/Hero";
import { AnimalCard } from "@/components/AnimalCard";
import { HowToHelp } from "@/components/HowToHelp";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

import cat1 from "@/assets/cat-1.jpg";
import dog1 from "@/assets/dog-1.jpg";
import cat2 from "@/assets/cat-2.jpg";
import dog2 from "@/assets/dog-2.jpg";
import cat3 from "@/assets/cat-3.jpg";
import dog3 from "@/assets/dog-3.jpg";

const animals = [
  {
    name: "Luna",
    age: "2 anos",
    species: "Gato",
    description: "Linda gatinha laranja, muito carinhosa e brincalhona. Adora colo e carinho.",
    image: cat1,
  },
  {
    name: "Max",
    age: "3 anos",
    species: "Cachorro",
    description: "Golden retriever super amigável. Perfeito para famílias com crianças.",
    image: dog1,
  },
  {
    name: "Mia",
    age: "6 meses",
    species: "Gato",
    description: "Filhotinha cheia de energia. Adora brincar e explorar novos lugares.",
    image: cat2,
  },
  {
    name: "Thor",
    age: "4 anos",
    species: "Cachorro",
    description: "Cão de porte médio, dócil e protetor. Ótimo companheiro para caminhadas.",
    image: dog2,
  },
  {
    name: "Nina",
    age: "1 ano",
    species: "Gato",
    description: "Gatinha preta elegante e independente. Se dá bem com outros pets.",
    image: cat3,
  },
  {
    name: "Zeus",
    age: "8 meses",
    species: "Cachorro",
    description: "Husky energético e inteligente. Precisa de espaço para brincar.",
    image: dog3,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Animais Disponíveis para Adoção
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conheça nossos amigos que estão esperando por uma família amorosa
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {animals.map((animal, index) => (
              <AnimalCard key={index} {...animal} />
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline" className="border-border hover:bg-accent hover:text-accent-foreground">
              Ver Todos os Animais
            </Button>
          </div>
        </div>
      </section>

      <HowToHelp />

      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">Entre em Contato</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Tem dúvidas sobre adoção ou quer nos ajudar? Estamos aqui para você!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="font-semibold text-foreground">Telefone</span>
                <span className="text-muted-foreground">(11) 99999-9999</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-secondary text-secondary-foreground">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="font-semibold text-foreground">Email</span>
                <span className="text-muted-foreground">contato@onganimais.org</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-primary text-primary-foreground">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="font-semibold text-foreground">Endereço</span>
                <span className="text-muted-foreground">São Paulo, SP</span>
              </div>
            </div>
            
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Enviar Mensagem
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-foreground/5 py-8">
        <div className="container px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 ONG Resgate Animal. Feito com amor por quem acredita em segundas chances.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
