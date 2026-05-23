<template>
  <div class="bg-background text-foreground font-sans overflow-x-hidden">

    <!-- ══ NAV ══ -->
    <nav :class="[
      'fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b',
      scrolled ? 'bg-background/94 backdrop-blur-xl border-border' : 'border-transparent'
    ]">
      <div class="max-w-[1200px] mx-auto px-8 h-17 flex items-center gap-8">

        <a href="#inicio" class="flex items-center gap-2.5 no-underline shrink-0" @click.prevent="scrollTo('inicio')">
          <div class="w-9 h-9 bg-primary rounded-[10px] flex items-center justify-center shrink-0">
            <svg class="w-4.5 h-4.5 text-primary-foreground" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span class="font-display text-[21px] tracking-wide text-foreground">BarberFinance</span>
        </a>

        <ul class="hidden md:flex gap-8 list-none ml-auto p-0">
          <li v-for="link in navLinks" :key="link.id">
            <a :href="'#' + link.id"
              class="text-sm font-medium text-muted-foreground no-underline hover:text-primary transition-colors"
              @click.prevent="scrollTo(link.id)">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <NuxtLink to="/login"
          class="hidden md:inline-flex ml-4 bg-primary text-primary-foreground text-[13px] font-bold px-[22px] py-2.5 rounded-full no-underline hover:brightness-110 hover:-translate-y-px transition-all whitespace-nowrap">
          Conhecer o sistema
        </NuxtLink>

        <button class="md:hidden ml-auto bg-transparent border-0 text-muted-foreground cursor-pointer p-1"
          @click="mobileOpen = !mobileOpen" aria-label="Menu">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="22" height="22">
            <path v-if="!mobileOpen" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <Transition name="mobile-menu">
        <div v-if="mobileOpen"
          class="md:hidden bg-background/97 backdrop-blur-xl border-t border-border px-8 py-6 flex flex-col gap-4">
          <a v-for="link in navLinks" :key="link.id" :href="'#' + link.id"
            class="text-[15px] font-medium text-muted-foreground no-underline hover:text-primary transition-colors"
            @click.prevent="scrollTo(link.id); mobileOpen = false">
            {{ link.label }}
          </a>
          <a href="#cta"
            class="inline-flex justify-center bg-primary text-primary-foreground font-bold px-6 py-3 rounded-full mt-1 no-underline"
            @click.prevent="scrollTo('cta'); mobileOpen = false">
            Conhecer o sistema
          </a>
        </div>
      </Transition>
    </nav>

    <!-- ══ HERO ══ -->
    <section id="inicio" class="min-h-screen flex items-center pt-[120px] pb-20 relative overflow-hidden">
      <div class="absolute -top-[100px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse,color-mix(in_oklch,var(--primary)_8%,transparent)_0%,transparent_70%)] pointer-events-none" />
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
        style="background-image:linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px);background-size:56px 56px" />

      <div class="max-w-[1200px] mx-auto px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center w-full">

        <!-- left -->
        <div>
          <div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-[14px] py-1.5 text-[11px] font-semibold tracking-[.1em] uppercase text-primary mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Desenvolvido por alunos de extensão
          </div>

          <h1 class="font-display text-[clamp(52px,7vw,88px)] leading-none tracking-[.02em] mb-6">
            Sua barbearia<br><em class="not-italic text-primary">no controle.</em>
          </h1>

          <p class="text-muted-foreground text-[17px] leading-[1.7] max-w-[440px] mb-10">
            Um sistema feito especialmente para barbearias que querem clareza financeira — saber o que entra, o que sai e quanto cada barbeiro gera.
          </p>

          <div class="flex gap-4 items-center flex-wrap">
            <a href="#funcionalidades"
              class="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold text-sm px-7 py-3.5 rounded-full no-underline shadow-[0_4px_28px_color-mix(in_oklch,var(--primary)_30%,transparent)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
              @click.prevent="scrollTo('funcionalidades')">
              Ver o sistema
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <a href="#como-funciona"
              class="inline-flex items-center gap-1.5 text-muted-foreground text-sm font-medium no-underline hover:text-foreground transition-colors"
              @click.prevent="scrollTo('como-funciona')">
              Como funciona
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
            </a>
          </div>

          <div class="flex gap-10 mt-12 pt-8 border-t border-border">
            <div v-for="stat in heroStats" :key="stat.label">
              <div class="font-display text-[28px] tracking-[.02em] text-primary">{{ stat.value }}</div>
              <div class="text-[12px] text-muted-foreground/60 mt-0.5">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- right — mockup -->
        <div class="relative">
          <div class="hidden lg:flex absolute -left-[60px] top-[30%] bg-card border border-border rounded-[14px] px-[14px] py-2.5 items-center gap-2.5 z-10 shadow-lg animate-[floatA_5s_ease-in-out_infinite]">
            <div class="w-[30px] h-[30px] rounded-[9px] bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 19V5m-7 7l7-7 7 7" /></svg>
            </div>
            <div>
              <div class="text-[10px] text-muted-foreground/60">Entrada hoje</div>
              <div class="text-[13px] font-bold text-primary-text">+ R$ 1.240</div>
            </div>
          </div>

          <div class="hidden lg:flex absolute -right-[48px] top-[55%] bg-card border border-border rounded-[14px] px-[14px] py-2.5 items-center gap-2.5 z-10 shadow-lg animate-[floatB_4.5s_ease-in-out_infinite]">
            <div class="w-[30px] h-[30px] rounded-[9px] bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <div>
              <div class="text-[10px] text-muted-foreground/60">Lucro mensal</div>
              <div class="text-[13px] font-bold text-primary">R$ 8.530</div>
            </div>
          </div>

          <div class="bg-card border border-border rounded-[20px] p-6 relative overflow-hidden">
            <div class="flex justify-between items-start mb-[18px]">
              <div>
                <div class="text-[11px] text-muted-foreground/60 mb-0.5">Saldo disponível</div>
                <div class="font-display text-[30px] tracking-[.02em] text-primary">R$ 12.840,00</div>
              </div>
              <div class="text-[12px] font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">Maio 2026</div>
            </div>
            <div class="flex items-end gap-[5px] h-16 mb-[18px]">
              <div v-for="bar in mockBars" :key="bar.id" class="flex-1 rounded-t-[4px]"
                :class="bar.type === 'in' ? 'bg-chart-1/60' : 'bg-destructive/30'"
                :style="{ height: bar.h + '%' }" />
            </div>
            <div class="flex flex-col gap-2">
              <div v-for="tx in mockTxs" :key="tx.name"
                class="flex items-center gap-2.5 bg-muted/30 rounded-xl px-3 py-2.5">
                <div class="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  :class="tx.type === 'in' ? 'bg-chart-1/20 text-chart-1' : 'bg-destructive/20 text-destructive'">
                  <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path v-if="tx.type === 'in'" d="M12 19V5m-7 7l7-7 7 7" />
                    <path v-else d="M12 5v14m7-7l-7 7-7-7" />
                  </svg>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="text-[12px] font-medium truncate">{{ tx.name }}</div>
                  <div class="text-[10px] text-muted-foreground/60">{{ tx.date }}</div>
                </div>
                <div class="text-[13px] font-semibold shrink-0"
                  :class="tx.type === 'in' ? 'text-chart-1' : 'text-destructive'">
                  {{ tx.type === 'in' ? '+' : '-' }} R$ {{ tx.value }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ FUNCIONALIDADES ══ -->
    <section id="funcionalidades" class="py-[110px]">
      <div class="max-w-[1200px] mx-auto px-8">
        <div class="text-center mb-14">
          <div class="section-label">Funcionalidades</div>
          <h2 class="font-display text-[clamp(38px,5.5vw,64px)] leading-[1.05] tracking-[.02em] mb-4">
            Tudo o que você precisa<br>em um só lugar
          </h2>
          <p class="text-muted-foreground text-base max-w-[520px] mx-auto">Três módulos pensados para facilitar o dia a dia financeiro da sua barbearia.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="feat in features" :key="feat.title"
            class="bg-card border border-border rounded-[20px] p-7 relative overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 group">
            <div class="w-[46px] h-[46px] rounded-[13px] bg-primary/10 flex items-center justify-center mb-[18px] text-primary group-hover:scale-110 transition-transform" v-html="feat.icon" />
            <div class="text-base font-bold mb-2">{{ feat.title }}</div>
            <p class="text-muted-foreground text-[13px] leading-[1.6] mb-3.5">{{ feat.description }}</p>
            <ul class="list-none p-0 flex flex-col gap-[7px]">
              <li v-for="item in feat.items" :key="item" class="text-[12px] text-muted-foreground/70 flex items-center gap-[7px]">
                <span class="w-[5px] h-[5px] rounded-full bg-primary shrink-0" />
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ COMO FUNCIONA ══ -->
    <section id="como-funciona" class="py-[110px]">
      <div class="max-w-[1200px] mx-auto px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <div class="section-label">Como funciona</div>
            <h2 class="font-display text-[clamp(38px,5.5vw,64px)] leading-[1.05] tracking-[.02em] mb-4">
              Simples como<br>uma boa navalha.
            </h2>
            <p class="text-muted-foreground text-base mb-8">Em poucos minutos você já consegue lançar, acompanhar e entender os números da sua barbearia.</p>

            <div class="flex flex-col gap-[26px]">
              <div v-for="(step, i) in steps" :key="step.title" class="flex gap-[18px] group">
                <div class="w-9 h-9 rounded-full border-2 border-primary/30 flex items-center justify-center text-sm font-bold text-primary shrink-0 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all">
                  {{ i + 1 }}
                </div>
                <div>
                  <div class="text-[15px] font-semibold mb-1">{{ step.title }}</div>
                  <p class="text-[13px] text-muted-foreground leading-[1.6]">{{ step.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-card border border-border rounded-[20px] p-6 relative overflow-hidden">
            <div class="flex justify-between items-start mb-[18px]">
              <div>
                <div class="text-[11px] text-muted-foreground/60 mb-0.5">Faturamento — Maio</div>
                <div class="font-display text-[30px] tracking-[.02em] text-primary">R$ 28.400,00</div>
              </div>
              <div class="text-right">
                <div class="text-[11px] text-muted-foreground/60 mb-0.5">vs mês anterior</div>
                <div class="text-[13px] font-bold text-chart-1">▲ +18%</div>
              </div>
            </div>
            <div class="flex items-end gap-[5px] h-20 mb-5">
              <div v-for="bar in mockBars2" :key="bar.id" class="flex-1 rounded-t-[4px]"
                :class="bar.type === 'in' ? 'bg-chart-1/60' : 'bg-destructive/30'"
                :style="{ height: bar.h + '%' }" />
            </div>
            <div class="grid grid-cols-3 gap-2.5 mb-3">
              <div class="bg-chart-1/10 border border-chart-1/20 rounded-xl p-3">
                <div class="text-[10px] text-muted-foreground/60 mb-1">Entradas</div>
                <div class="text-[15px] font-bold text-chart-1">R$ 37k</div>
              </div>
              <div class="bg-destructive/10 border border-destructive/20 rounded-xl p-3">
                <div class="text-[10px] text-muted-foreground/60 mb-1">Saídas</div>
                <div class="text-[15px] font-bold text-destructive">R$ 8,6k</div>
              </div>
              <div class="bg-primary/10 border border-primary/20 rounded-xl p-3">
                <div class="text-[10px] text-muted-foreground/60 mb-1">Lucro</div>
                <div class="text-[15px] font-bold text-primary">R$ 11k</div>
              </div>
            </div>
            <div class="flex flex-col gap-2 mt-3">
              <div v-for="tx in mockTxs2" :key="tx.name"
                class="flex items-center gap-2.5 bg-muted/30 rounded-xl px-3 py-2.5">
                <div class="w-7 h-7 rounded-full bg-chart-1/20 text-chart-1 flex items-center justify-center shrink-0">
                  <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 19V5m-7 7l7-7 7 7" /></svg>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="text-[12px] font-medium truncate">{{ tx.name }}</div>
                  <div class="text-[10px] text-muted-foreground/60">{{ tx.note }}</div>
                </div>
                <div class="text-[13px] font-semibold text-chart-1 shrink-0">{{ tx.value }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ BARBEIROS ══ -->
    <section id="barbeiros" class="py-[110px]">
      <div class="max-w-[1200px] mx-auto px-8">
        <div class="text-center mb-14">
          <div class="section-label">Gestão de Equipe</div>
          <h2 class="font-display text-[clamp(38px,5.5vw,64px)] leading-[1.05] tracking-[.02em] mb-4">
            Saiba quanto cada<br><span class="text-muted-foreground/40">barbeiro gera</span>
          </h2>
          <p class="text-muted-foreground text-base max-w-[520px] mx-auto">Acompanhe a performance individual, distribua comissões e motive sua equipe com metas claras.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-9">
          <div v-for="barber in barbers" :key="barber.name"
            class="bg-card border border-border rounded-[20px] p-[22px] transition-all duration-300 hover:border-primary/20 hover:-translate-y-[3px]">
            <div class="flex items-center gap-2.5 mb-[18px]">
              <div class="w-[42px] h-[42px] rounded-[13px] bg-primary/10 flex items-center justify-center text-base font-bold text-primary shrink-0">
                {{ barber.name[0] }}
              </div>
              <div>
                <div class="text-sm font-semibold">{{ barber.name }}</div>
                <div class="text-[11px] text-muted-foreground/60">{{ barber.role }}</div>
              </div>
              <div class="ml-auto text-[11px] font-semibold text-chart-1 bg-chart-1/10 border border-chart-1/20 px-2.5 py-1 rounded-full shrink-0">Ativo</div>
            </div>
            <div class="flex flex-col gap-2">
              <div class="flex justify-between text-[13px]">
                <span class="text-muted-foreground/60">Atendimentos</span>
                <span class="font-semibold">{{ barber.services }}</span>
              </div>
              <div class="flex justify-between text-[13px]">
                <span class="text-muted-foreground/60">Faturado</span>
                <span class="font-semibold text-primary">R$ {{ barber.revenue }}</span>
              </div>
              <div class="flex justify-between text-[13px]">
                <span class="text-muted-foreground/60">Comissão</span>
                <span class="font-semibold text-chart-1">R$ {{ barber.commission }}</span>
              </div>
            </div>
            <div class="mt-3.5">
              <div class="h-1 bg-muted rounded-full overflow-hidden">
                <div class="h-full bg-primary rounded-full transition-all" :style="{ width: barber.progress + '%' }" />
              </div>
              <div class="text-[10px] text-muted-foreground/60 mt-1.5">{{ barber.progress }}% da meta mensal</div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2 justify-center">
          <span v-for="tag in barberTags" :key="tag"
            class="bg-muted/30 border border-border text-muted-foreground text-[12px] px-3.5 py-[7px] rounded-full">
            {{ tag }}
          </span>
        </div>
      </div>
    </section>

    <!-- ══ RELATÓRIOS ══ -->
    <section id="relatorios" class="py-[110px]">
      <div class="max-w-[1200px] mx-auto px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          <div class="grid grid-cols-2 gap-3.5">
            <div v-for="stat in reportStats" :key="stat.label"
              class="rounded-[18px] p-5 border transition-all duration-300 hover:border-primary/20"
              :class="stat.featured ? 'col-span-2 bg-primary/10 border-primary/25' : 'bg-card border-border'">
              <div class="text-[11px] text-muted-foreground/60 uppercase tracking-[.1em] mb-1.5">{{ stat.label }}</div>
              <div class="font-display text-[34px] tracking-[.02em]" :class="stat.featured ? 'text-primary' : ''">{{ stat.value }}</div>
              <div class="flex items-center gap-1 text-[12px] mt-1.5"
                :class="stat.up ? 'text-chart-1' : 'text-destructive'">
                <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path :d="stat.up ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'" />
                </svg>
                {{ stat.change }} vs mês anterior
              </div>
            </div>
          </div>

          <div>
            <div class="section-label">Relatórios</div>
            <h2 class="font-display text-[clamp(38px,5.5vw,64px)] leading-[1.05] tracking-[.02em] mb-4">
              Dados claros para<br>decisões certas.
            </h2>
            <p class="text-muted-foreground text-base mb-7">Visualize o desempenho do negócio com gráficos e relatórios detalhados. Saiba exatamente onde o dinheiro está entrando e saindo.</p>
            <div class="flex flex-col gap-3.5">
              <div v-for="item in reportItems" :key="item" class="flex items-center gap-2.5 text-sm text-muted-foreground">
                <div class="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <div class="w-[5px] h-[5px] rounded-full bg-primary" />
                </div>
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ CTA ══ -->
    <section id="cta" class="py-[110px]">
      <div class="max-w-[1200px] mx-auto px-8">
        <div class="bg-card border border-primary/20 rounded-[28px] px-[60px] py-20 text-center relative overflow-hidden max-w-[820px] mx-auto">
          <div class="absolute -top-[100px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[radial-gradient(ellipse,color-mix(in_oklch,var(--primary)_10%,transparent)_0%,transparent_70%)] pointer-events-none" />
          <div class="inline-flex items-center gap-2 bg-muted/30 border border-border rounded-full px-[18px] py-2 text-[12px] text-primary mb-8 relative">
            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            Projeto de Extensão Universitária
          </div>
          <h2 class="font-display text-[clamp(44px,7vw,76px)] leading-[1.05] tracking-[.02em] mb-4 relative">
            Pronto para ter<br>controle total?
          </h2>
          <p class="text-muted-foreground text-base max-w-[460px] mx-auto mb-10 relative">
            Este sistema foi desenvolvido especialmente para a sua barbearia. Vamos apresentar tudo pessoalmente.
          </p>
          <div class="flex justify-center relative">
            <NuxtLink to="/login"
              class="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold text-[15px] px-[34px] py-4 rounded-full no-underline hover:brightness-110 hover:-translate-y-0.5 transition-all">
              Conhecer o sistema
            </NuxtLink>
          </div>
          <p class="text-muted-foreground/50 text-[12px] mt-5 relative">
            Desenvolvido com dedicação pela equipe de extensão ✦ Para você e sua equipe
          </p>
        </div>
      </div>
    </section>

    <!-- ══ FOOTER ══ -->
    <footer class="border-t border-border py-10">
      <div class="max-w-[1200px] mx-auto px-8 flex items-center justify-between flex-wrap gap-6">
        <a href="#inicio" class="flex items-center gap-2.5 no-underline" @click.prevent="scrollTo('inicio')">
          <div class="w-9 h-9 bg-primary rounded-[10px] flex items-center justify-center shrink-0">
            <svg class="w-4.5 h-4.5 text-primary-foreground" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span class="font-display text-[21px] tracking-wide">BarberFinance</span>
        </a>
        <p class="text-[13px] text-muted-foreground/50">Projeto de Extensão Universitária — 2026</p>
        <div class="flex gap-6">
          <a v-for="link in navLinks" :key="link.id" :href="'#' + link.id"
            class="text-[13px] text-muted-foreground/50 no-underline hover:text-primary transition-colors"
            @click.prevent="scrollTo(link.id)">
            {{ link.label }}
          </a>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
definePageMeta({ layout: 'landing-page' })
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileOpen = ref(false)
const handleScroll = () => { scrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const navLinks = [
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'barbeiros', label: 'Equipe' },
  { id: 'relatorios', label: 'Relatórios' },
]
const heroStats = [
  { value: '100%', label: 'focado em barbearias' },
  { value: '3', label: 'módulos integrados' },
  { value: 'Fácil', label: 'de usar, todo dia' },
]
const mockBars = [
  { id: 1, h: 70, type: 'in' }, { id: 2, h: 38, type: 'out' },
  { id: 3, h: 85, type: 'in' }, { id: 4, h: 28, type: 'out' },
  { id: 5, h: 62, type: 'in' }, { id: 6, h: 44, type: 'out' },
  { id: 7, h: 90, type: 'in' }, { id: 8, h: 50, type: 'out' },
  { id: 9, h: 74, type: 'in' }, { id: 10, h: 32, type: 'out' },
]
const mockTxs = [
  { name: 'Corte + Barba — João', date: 'Hoje, 10:30', value: '75,00', type: 'in' },
  { name: 'Produto — Pomada', date: 'Hoje, 09:15', value: '45,00', type: 'out' },
  { name: 'Pacote mensal — Pedro', date: 'Ontem', value: '250,00', type: 'in' },
]
const features = [
  {
    title: 'Lançamentos Financeiros',
    description: 'Registre entradas e saídas do caixa de forma rápida, com categorias organizadas e histórico completo.',
    icon: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>`,
    items: ['Entradas e saídas categorizadas', 'Filtro por período e tipo', 'Histórico de movimentações', 'Saldo em tempo real'],
  },
  {
    title: 'Gestão de Barbeiros',
    description: 'Cadastre toda a equipe, defina comissões e acompanhe quanto cada profissional está gerando.',
    icon: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"/></svg>`,
    items: ['Cadastro completo de barbeiros', 'Comissões calculadas automaticamente', 'Acompanhamento de metas', 'Ranking de desempenho'],
  },
  {
    title: 'Relatórios e Gráficos',
    description: 'Visualize o desempenho do negócio com gráficos claros e relatórios prontos para análise.',
    icon: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`,
    items: ['Gráficos de entradas e saídas', 'Comparativo entre períodos', 'Relatório por barbeiro', 'Exportação em PDF'],
  },
]
const steps = [
  { title: 'Cadastre sua barbearia', description: 'Crie sua conta com os dados da barbearia. Rápido, direto e sem burocracia.' },
  { title: 'Adicione sua equipe', description: 'Cadastre os barbeiros, defina as porcentagens de comissão e as metas de cada um.' },
  { title: 'Lance entradas e saídas', description: 'Registre qualquer movimentação financeira de onde você estiver, em segundos.' },
  { title: 'Acompanhe os resultados', description: 'Acesse relatórios, gráficos e tome decisões com base em dados reais do seu negócio.' },
]
const mockBars2 = [
  { id: 1, h: 55, type: 'in' }, { id: 2, h: 30, type: 'out' },
  { id: 3, h: 72, type: 'in' }, { id: 4, h: 22, type: 'out' },
  { id: 5, h: 90, type: 'in' }, { id: 6, h: 40, type: 'out' },
  { id: 7, h: 68, type: 'in' }, { id: 8, h: 35, type: 'out' },
  { id: 9, h: 100, type: 'in' }, { id: 10, h: 48, type: 'out' },
  { id: 11, h: 83, type: 'in' }, { id: 12, h: 27, type: 'out' },
]
const mockTxs2 = [
  { name: 'Lucas Ferreira — 142 atendimentos', note: 'Top barbeiro do mês', value: 'R$ 7.100' },
  { name: 'Rafael Costa — 98 atendimentos', note: '62% da meta cumprida', value: 'R$ 4.900' },
]
const barbers = [
  { name: 'Lucas Ferreira', role: 'Barbeiro Sênior', services: 142, revenue: '7.100', commission: '2.130', progress: 87 },
  { name: 'Rafael Costa', role: 'Barbeiro', services: 98, revenue: '4.900', commission: '1.470', progress: 62 },
  { name: 'Mateus Lima', role: 'Barbeiro', services: 76, revenue: '3.800', commission: '1.140', progress: 48 },
]
const barberTags = ['Comissão automática', 'Meta mensal', 'Ranking semanal', 'Relatório individual', 'Histórico de atendimentos']
const reportStats = [
  { label: 'Faturamento Mensal', value: 'R$ 28.400', change: '+18%', up: true, featured: true },
  { label: 'Lucro Líquido', value: 'R$ 11.200', change: '+12%', up: true, featured: false },
  { label: 'Despesas', value: 'R$ 8.640', change: '-5%', up: false, featured: false },
  { label: 'Ticket Médio', value: 'R$ 68', change: '+8%', up: true, featured: false },
]
const reportItems = [
  'Fluxo de caixa mensal e semanal',
  'Comparativo entre períodos',
  'Relatório por barbeiro',
  'Categorias de despesas',
  'Exportação em PDF',
  'Dashboard em tempo real',
]
</script>

<style scoped>
.font-display { font-family: 'Bebas Neue', sans-serif; }

.section-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--primary);
  margin-bottom: 1rem;
}
.section-label::before {
  content: '';
  display: block;
  width: 20px;
  height: 1.5px;
  background: var(--primary);
}

@keyframes floatA {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
@keyframes floatB {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-7px); }
}

.mobile-menu-enter-active,
.mobile-menu-leave-active { transition: all 0.25s ease; }
.mobile-menu-enter-from,
.mobile-menu-leave-to     { opacity: 0; transform: translateY(-8px); }
</style>