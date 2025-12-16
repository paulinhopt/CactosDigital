import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ArrowRight, Target, Users, Lightbulb, Heart, Shield, Award, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Sobre() {
  return (
    <Layout 
      title="Sobre a Cactos Digital - Consultoria em Transformação Digital"
      description="Conheça nossa filosofia, abordagem e como ajudamos empresas a crescer através da tecnologia de forma responsável e sustentável."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sobre a Cactos Digital
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Somos uma consultoria especializada em transformação digital responsável, 
              que acredita que a tecnologia deve servir ao negócio, não o contrário.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">
                <Award className="w-3 h-3 mr-1" />
                15+ Anos de Experiência
              </Badge>
              <Badge variant="outline">
                <TrendingUp className="w-3 h-3 mr-1" />
                50+ Projetos Realizados
              </Badge>
              <Badge variant="outline">
                <Heart className="w-3 h-3 mr-1" />
                Abordagem Humana
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Propósito da Consultoria */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Nosso Propósito
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Acreditamos que a transformação digital deve ser um processo natural, 
                sustentável e centrado nas pessoas. Nossa missão é ajudar empresas a 
                crescer através da tecnologia, sempre com foco no negócio e no 
                desenvolvimento humano.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Não somos apenas consultores de tecnologia. Somos parceiros estratégicos 
                que entendem que cada empresa é única e merece uma abordagem personalizada.
              </p>
              <Button asChild>
                <Link href="/agende">
                  Conheça Nossa Metodologia
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Tecnologia como Meio, não Fim
              </h3>
              <p className="text-muted-foreground mb-6">
                Para nós, a tecnologia é uma ferramenta poderosa, mas nunca o objetivo final. 
                O que realmente importa é resolver problemas de negócio e criar valor para 
                clientes e colaboradores.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Target className="h-5 w-5 text-primary mr-3" />
                  <span className="text-foreground">Foco no problema, não na solução</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary mr-3" />
                  <span className="text-foreground">Pessoas no centro da transformação</span>
                </div>
                <div className="flex items-center">
                  <Lightbulb className="h-5 w-5 text-primary mr-3" />
                  <span className="text-foreground">Inovação responsável e sustentável</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Filosofia de Trabalho */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nossa Filosofia de Trabalho
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pilares fundamentais que guiam nossa atuação e definem nossa abordagem
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
            <AccordionItem value="estrategia">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Estratégia Primeiro</h3>
                    <p className="text-sm text-muted-foreground">Sempre começamos entendendo o negócio e seus objetivos</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Antes de sugerir qualquer tecnologia, mergulhamos fundo no contexto 
                    da empresa, seus desafios e oportunidades de crescimento.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Análise de Negócio</Badge>
                    <Badge variant="outline">Mapeamento de Processos</Badge>
                    <Badge variant="outline">Definição de Objetivos</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="pessoas">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Pessoas no Centro</h3>
                    <p className="text-sm text-muted-foreground">Capacitamos e empoderamos equipes, não as substituímos</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Acreditamos que a transformação só acontece quando as pessoas estão 
                    engajadas e preparadas para abraçar as mudanças.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Capacitação</Badge>
                    <Badge variant="outline">Treinamento</Badge>
                    <Badge variant="outline">Mudança Cultural</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="impacto">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                    <Heart className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Impacto Sustentável</h3>
                    <p className="text-sm text-muted-foreground">Soluções que crescem com o negócio e duram no longo prazo</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Não buscamos soluções rápidas, mas sim transformações que geram 
                    valor duradouro e sustentável para a organização.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Sustentabilidade</Badge>
                    <Badge variant="outline">Escalabilidade</Badge>
                    <Badge variant="outline">ROI Duradouro</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="inovacao">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Lightbulb className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Inovação Responsável</h3>
                    <p className="text-sm text-muted-foreground">Tecnologia que resolve problemas reais, não cria novos</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Priorizamos soluções práticas e testadas que realmente agregam 
                    valor, evitando modismos tecnológicos desnecessários.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Soluções Práticas</Badge>
                    <Badge variant="outline">Tecnologia Testada</Badge>
                    <Badge variant="outline">Valor Real</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="transparencia">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mr-4">
                    <Shield className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Transparência Total</h3>
                    <p className="text-sm text-muted-foreground">Comunicação clara e honesta em todas as etapas do projeto</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Mantemos nossos clientes informados sobre progresso, desafios e 
                    decisões, sempre com transparência e clareza.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Comunicação Clara</Badge>
                    <Badge variant="outline">Relatórios Regulares</Badge>
                    <Badge variant="outline">Honestidade</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="parceria">
              <AccordionTrigger className="text-left">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                    <ArrowRight className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Parceria de Longo Prazo</h3>
                    <p className="text-sm text-muted-foreground">Relacionamento contínuo, não apenas entrega pontual</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pl-16">
                  <p className="text-muted-foreground mb-4">
                    Estamos aqui para acompanhar a evolução do projeto e apoiar 
                    o crescimento contínuo da empresa.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Acompanhamento</Badge>
                    <Badge variant="outline">Suporte Contínuo</Badge>
                    <Badge variant="outline">Evolução</Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Papel da Consultoria */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nosso Papel no Crescimento do Negócio
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Atuamos como catalisadores da transformação, acelerando o crescimento 
              através de estratégias tecnológicas alinhadas com os objetivos de negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Como Atuamos ao Lado da Equipe
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Diagnóstico Colaborativo</h4>
                    <p className="text-muted-foreground">Trabalhamos junto com a equipe para entender os desafios e oportunidades</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Capacitação Contínua</h4>
                    <p className="text-muted-foreground">Transferimos conhecimento e empoderamos a equipe para dar continuidade</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Acompanhamento Próximo</h4>
                    <p className="text-muted-foreground">Estamos sempre disponíveis para orientar e ajustar estratégias</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Breve Histórico
              </h3>
              <p className="text-muted-foreground mb-6">
                Fundada por profissionais com mais de 15 anos de experiência em 
                transformação digital, a Cactos Digital nasceu da necessidade de 
                oferecer uma abordagem mais humana e estratégica para a tecnologia.
              </p>
              <p className="text-muted-foreground mb-6">
                Nossa trajetória é marcada por projetos que realmente transformaram 
                negócios, sempre com foco na sustentabilidade e no desenvolvimento 
                das pessoas envolvidas.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Projetos Realizados</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">Anos de Experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para Conhecer Nossa Abordagem?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Agende uma conversa e descubra como podemos ajudar sua empresa a crescer
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/agende">
              Agendar Consultoria Gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  )
}