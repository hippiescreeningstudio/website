"use client";

import Container from "@/app/_components/container";
import { Intro } from "@/app/_components/navigation";
import { Footer } from "@/app/_components/footer";
import { QuestionnaireSection } from "@/app/_components/questionnaire-section";
import { FeedbackSection } from "@/app/_components/feedback-section";
import { Language, useLanguage } from "@/contexts/language-context";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { films } from "@/lib/zwischenwelt";
import styles from "./zwischenwelt.module.css";

function SeriesTitle() {
  return (
    <h1>
      <Image priority unoptimized width={798} height={266} src="/assets/zwischenwelt/title.png"
        alt="Zwischenwelt · 世界之间 · Chinesische Filmreihe 中国电影选映" />
    </h1>
  );
}

function SeriesHero({ zh }: { zh: boolean }) {
  return (
    <section className={styles.hero}>
      <SeriesTitle />
      <p className={styles.date}>
        {zh ? "2027 年 1 月 7–31 日 · 慕尼黑" : "7–31 January 2027 · Munich"}
      </p>
      <Link className={styles.cta} href={zh ? "/zh/zwischenwelt" : "/zwischenwelt"}>
        {zh ? "放映时间与购票" : "Programme & tickets"} <span aria-hidden>→</span>
      </Link>
    </section>
  );
}

function Programme({ language }: { language: Language }) {
  const zh = language === "zh";
  const date = new Intl.DateTimeFormat(zh ? "zh-CN" : "en-GB", {
    weekday: "short", day: "numeric", month: "short", timeZone: "Europe/Berlin",
  });

  return (
    <div className={styles.programme}>
      <Container>
        <header className={styles.header}>
          <div>
            <SeriesTitle />
            <p className="text-2xl mt-4">{zh ? "2027 年 1 月 7–31 日 · 慕尼黑" : "7–31 January 2027 · Munich"}</p>
          </div>
          <p className="text-xl leading-relaxed">
            {zh
              ? "一场跨越海洋的巡演，一次台风前的寻父之旅，一个重返童年的拉萨之夜。六部华语电影，在故乡与远方、记忆与现实之间，寻找那些正在消逝或刚刚成形的世界。"
              : "A dance troupe crosses an ocean. A bride searches for her father before a typhoon. A filmmaker returns to Lhasa to reconstruct a childhood. Six films from the Chinese-speaking world trace the distance between the places we remember and the ones we return to."}
          </p>
        </header>
        <div className={styles.partners}>
          <span>{zh ? "联合策划" : "In collaboration with"}</span>
          <a href="https://luma.com/user/yuanwangWEH">
            <Image unoptimized src="/assets/zwischenwelt/weh.png" alt="WEH" width={80} height={37} />
          </a>
          <a href="https://thedissidents.net/chs/">
            <Image src="/assets/zwischenwelt/dissidents.svg" alt="The Dissidents" width={116} height={32} />
          </a>
        </div>
        <h2 className="text-3xl md:text-5xl">{zh ? "放映时间与购票" : "Programme & tickets"}</h2>
        <p className="my-5 font-sans">
          {zh ? "慕尼黑当地时间 · 原声英文字幕 · 无映前广告，请准时入场。" : "Munich local time · Original audio with English subtitles · No ads before screenings. Please arrive on time."}
        </p>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {films.map(film => (
            <section key={film.id} id={film.id} className={styles.film}>
              <Image width={1440} height={810} src={`/assets/zwischenwelt/${film.id}.webp`} alt="" sizes="(min-width: 768px) 45vw, 100vw" />
              <h3 className="text-3xl mt-5">
                {zh ? film.titleZh : film.title} <span className="text-xl opacity-80">{zh ? film.title : film.titleZh}</span>
              </h3>
              <p className="font-sans text-sm mt-2">
                {zh ? film.directorZh : film.director} · {film.year} · {film.minutes} {zh ? "分钟" : "min"}
                {film.id === "linka" && (zh ? " · 德国首映" : " · German premiere")}
              </p>
              <p className="text-lg my-5 flex-1">{film[language]}</p>
              {film.shows.map(show => (
                <a className={styles.show} key={show.luma} href={`https://luma.com/${show.luma}`}>
                  <time>{date.format(Date.UTC(2027, 0, show.day))} · {show.time}</time>
                  <span>{show.venue}</span>
                  <span>{zh ? "购票" : "Tickets"} ↗</span>
                </a>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function SharedIndexPage({ targetLanguage, programme = false }: { targetLanguage: Language; programme?: boolean }) {
  const { setLanguage } = useLanguage();
  useEffect(() => {
    setLanguage(targetLanguage);
  }, [setLanguage, targetLanguage]);

  return (
    <>
      <Intro />
      <main lang={targetLanguage}>
        {programme ? <Programme language={targetLanguage} /> : (
          <>
            <SeriesHero zh={targetLanguage === "zh"} />
            <div className={styles.posters}>
              {films.map(film => (
                <Link key={film.id} href={`${targetLanguage === "zh" ? "/zh" : ""}/zwischenwelt#${film.id}`}>
                  <Image fill src={film.titleImage ?? `/assets/zwischenwelt/${film.id}.webp`} alt=""
                    sizes="(max-width: 767px) 80vw, (max-width: 1250px) 55vw, 680px" />
                  <span>
                    <span lang="zh">{film.titleZh}</span>
                    <i lang="en">{film.title}</i>
                  </span>
                </Link>
              ))}
            </div>
            <details>
              <summary className="cursor-pointer py-5 text-center">
                {targetLanguage === "zh" ? "问卷与反馈" : "Survey & feedback"}
              </summary>
              <Container className="my-12 grid md:grid-cols-2 gap-12">
                <QuestionnaireSection />
                <FeedbackSection />
              </Container>
            </details>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
