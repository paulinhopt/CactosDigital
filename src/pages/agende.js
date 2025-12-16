import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { CheckCircle, Clock, Users, Target, ArrowRight, Calendar, Phone, Mail, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { scheduleSchema } from '@/lib/schemas'

export default function Agende() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const form = useForm({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      nome: '',
      email: '',
      empresa: '',
      telefone: '',
      cargo: '',
      setor: '',
      tamanhoEmpresa: '',
      desafio: '',
      expectativa: '',
      disponibilidade: '',
      observacoes: ''
    }
  })

  const steps = [
    { id: 1, title: 'Informações Pessoais', fields: ['nome', 'email', 'telefone'] },
    { id: 2, title: 'Informações da Empresa', fields: ['empresa', 'cargo', 'setor', 'tamanhoEmpresa'] },
    { id: 3, title: 'Desafios e Expectativas', fields: ['desafio', 'expectativa'] },
    { id: 4, title: 'Disponibilidade', fields: ['disponibilidade', 'observacoes'] }
  ]

  const currentStepData = steps.find(step => step.id === currentStep)
  const progress = (currentStep / steps.length) * 100

  const nextStep = async () => {
    const fieldsToValidate = currentStepData.fields
    const isValid = await form.trigger(fieldsToValidate)
    
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/agendamento.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        form.reset()
        setCurrentStep(1)
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const beneficios = [
    {
      icone: Target,
      titulo: 'Diagnóstico Personalizado',
      descricao: 'Análise específica do seu cenário e identificação de oportunidades'
    },
    {
      icone: Users,
      titulo: 'Conversa com Especialistas',
      descricao: 'Discussão direta com nossos consultores experientes'
    },
    {
      icone: CheckCircle,
      titulo: 'Plano de Ação Inicial',
      descricao: 'Primeiros passos claros para começar sua transformação'
    },
    {
      icone: Clock,
      titulo: 'Sem Compromisso',
      descricao: 'Conversa gratuita e sem obrigação de contratação'
    }
  ]

  return (
    <Layout 
      title="Agende uma Consultoria Gratuita - Cactos Digital"
      description="Agende uma consultoria gratuita de 30 minutos e descubra como podemos ajudar sua empresa a crescer através da tecnologia."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Agende uma Consultoria Gratuita
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Conversa de 30 minutos para entender seu cenário e identificar 
              oportunidades de transformação digital para sua empresa.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              <Badge variant="secondary">30 minutos</Badge>
              <Badge variant="outline">Gratuito</Badge>
              <Badge variant="outline">Sem compromisso</Badge>
              <Badge variant="outline">Diagnóstico personalizado</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* O que é o Diagnóstico */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                O que é o Diagnóstico?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Uma conversa estruturada de 30 minutos onde entendemos profundamente 
                seu negócio, desafios atuais e objetivos de crescimento.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Não é uma venda disfarçada. É uma oportunidade genuína de trocar 
                experiências e identificar como a tecnologia pode acelerar seu crescimento.
              </p>
              <Button asChild>
                <a href="#formulario">
                  Preencher Formulário
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
            
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Como Funciona a Conversa
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Entendimento do Negócio</h4>
                    <p className="text-muted-foreground text-sm">Conhecemos sua empresa, mercado e objetivos</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Identificação de Desafios</h4>
                    <p className="text-muted-foreground text-sm">Mapeamos gargalos e oportunidades</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Proposta de Solução</h4>
                    <p className="text-muted-foreground text-sm">Sugerimos caminhos para transformação</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Próximos Passos</h4>
                    <p className="text-muted-foreground text-sm">Definimos como continuar, se fizer sentido</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Benefícios */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              O que Você Leva da Conversa
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Mesmo que não contratemos, você sai com insights valiosos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {beneficios.map((beneficio, index) => {
              const IconComponent = beneficio.icone
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{beneficio.titulo}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{beneficio.descricao}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Formulário */}
      <section id="formulario" className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Preencha o Formulário
            </h2>
            <p className="text-xl text-muted-foreground">
              Quanto mais informações, melhor poderemos preparar nossa conversa
            </p>
          </div>

          {submitStatus === 'success' && (
            <Alert className="mb-8">
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Solicitação Enviada com Sucesso!</h3>
                  <p>Entraremos em contato em até 24 horas para agendar a conversa.</p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {submitStatus === 'error' && (
            <Alert variant="destructive" className="mb-8">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Erro ao Enviar Solicitação</h3>
                  <p>Tente novamente ou entre em contato por telefone: (11) 99999-9999</p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <Card>
            <CardHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">
                    {currentStepData.title}
                  </h3>
                  <Badge variant="outline">
                    Etapa {currentStep} de {steps.length}
                  </Badge>
                </div>
                <Progress value={progress} className="w-full" />
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Etapa 1: Informações Pessoais */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="nome"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nome Completo *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Seu nome completo" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>E-mail *</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="seu@email.com" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <FormField
                          control={form.control}
                          name="telefone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefone</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(11) 99999-9999" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Etapa 2: Informações da Empresa */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="empresa"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nome da Empresa *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Nome da sua empresa" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="cargo"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Seu Cargo *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Seu cargo na empresa" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="setor"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Setor de Atuação</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione o setor" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="tecnologia">Tecnologia</SelectItem>
                                    <SelectItem value="varejo">Varejo</SelectItem>
                                    <SelectItem value="servicos">Serviços</SelectItem>
                                    <SelectItem value="industria">Indústria</SelectItem>
                                    <SelectItem value="saude">Saúde</SelectItem>
                                    <SelectItem value="educacao">Educação</SelectItem>
                                    <SelectItem value="financeiro">Financeiro</SelectItem>
                                    <SelectItem value="outros">Outros</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="tamanhoEmpresa"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Tamanho da Empresa</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione o tamanho" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="1-10">1-10 funcionários</SelectItem>
                                    <SelectItem value="11-50">11-50 funcionários</SelectItem>
                                    <SelectItem value="51-200">51-200 funcionários</SelectItem>
                                    <SelectItem value="201-500">201-500 funcionários</SelectItem>
                                    <SelectItem value="500+">Mais de 500 funcionários</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    )}

                    {/* Etapa 3: Desafios e Expectativas */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="desafio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Qual o principal desafio que sua empresa enfrenta hoje? *</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Descreva os principais problemas ou limitações..."
                                  className="min-h-[100px]"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="expectativa"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>O que você espera da transformação digital?</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Quais resultados você gostaria de alcançar?"
                                  className="min-h-[100px]"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Etapa 4: Disponibilidade */}
                    {currentStep === 4 && (
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="disponibilidade"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Melhor horário para conversar</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Selecione o horário" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="manha">Manhã (9h às 12h)</SelectItem>
                                  <SelectItem value="tarde">Tarde (14h às 17h)</SelectItem>
                                  <SelectItem value="final-tarde">Final da tarde (17h às 18h)</SelectItem>
                                  <SelectItem value="flexivel">Flexível</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="observacoes"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Observações adicionais</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Alguma informação adicional que gostaria de compartilhar?"
                                  className="min-h-[100px]"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Botões de Navegação */}
                    <div className="flex justify-between pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Anterior
                      </Button>
                      
                      {currentStep < steps.length ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                        >
                          Próximo
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button 
                          type="submit" 
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Enviando...' : 'Solicitar Consultoria Gratuita'}
                          <Calendar className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contato Alternativo */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Prefere Falar Diretamente?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Entre em contato por telefone ou e-mail para agendar sua consultoria
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+5511999999999">
                <Phone className="mr-2 h-5 w-5" />
                (11) 99999-9999
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="mailto:contato@cactosdigital.com">
                <Mail className="mr-2 h-5 w-5" />
                contato@cactosdigital.com
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
