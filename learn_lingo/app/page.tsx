import css from "./page.module.css";

export default function Home() {
  return (
    <div className={css.page}>
      <header className={css.header}>
        <div className={css.logoAndMenu}>
          <div className={css.logoBlock}>
            <svg className={css.logo}>
              <use href="/sprite.svg#ukraine"></use>
            </svg>
            <p className={css.logoText}>LearnLingo</p>
          </div>
          <ul className={css.menu}>
            <li className={css.menuItem}>
              <a href="">Home</a>
            </li>
            <li className={css.menuItem}>
              <a href="">Teachers</a>
            </li>
          </ul>
        </div>
        
        <div className={css.authorization}>
          <div className={css.loginBlock}>
            <svg className={css.authLogo}>
              <use href="/sprite.svg#log-in-01"></use>
            </svg>
            <a href="" className={css.loginLink}>Login</a>
          </div>
          <button className={css.registrationBtn}>Registration</button>
        </div>
      </header>

      <main>
        <div className={css.about}>
          <div className={css.infoBlock}>
            <h1 className={css.title}>Unlock your potential with the best <span className={css.titleDecoration}>language</span> tutors</h1>
            <p className={css.text}>Embark on an Exciting Language Journey with Expert Language Tutors: Elevate your language proficiency to new heights by connecting with highly qualified and experienced tutors.</p>
            <button className={css.startedBtn}>Get started</button>
          </div>
          <img src="/mainPictureYellow.png" alt="mainPicture"></img>
        </div>

        <div className={css.statistic}>
          <ul className={css.statisticCategories}>
            <li className={css.statisticItem}>
              <p className={css.count}>32,000+</p>
              <p className={css.categotyText}>Experienced tutors</p>
            </li>
            <li className={css.statisticItem}>
              <p className={css.count}>300,000+</p>
              <p className={css.categotyText}>5-star tutor reviews</p>
            </li>
            <li className={css.statisticItem}>
              <p className={css.count}>120+</p>
              <p className={css.categotyText}>Subjects taught</p>
            </li>
            <li className={css.statisticItem}>
              <p className={css.count}>200+</p>
              <p className={css.categotyText}>Tutor nationalities</p>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
