import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <div class={classNames(displayClass, "page-title")}>
      <a href={baseDir} class="page-title-link">
        <img src={baseDir + '/static/logo.png'} alt="" class="site-logo" />
        <h2 class="site-name">{title}</h2>
      </a>
    </div>
  )
}

PageTitle.css = `
.page-title {
  margin: 0;
}
.page-title-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  padding: 0.5rem 0 1rem 0;
}
.site-logo {
  width: 100%;
  max-width: 280px;
  height: auto;
  border-radius: 12px;
  transition: transform 0.2s ease;
}
.site-logo:hover {
  transform: scale(1.03);
}
.site-name {
  font-size: 1.5rem;
  font-family: var(--titleFont);
  font-weight: 700;
  margin: 0;
  text-align: center;
  line-height: 1.2;
  color: var(--secondary);
  letter-spacing: 0.03em;
}
.page-title-link:hover .site-name {
  color: var(--tertiary);
}
@media all and (max-width: 800px) {
  .page-title-link {
    flex-direction: column;
    gap: 0.5rem;
    padding: 0;
  }
  .site-logo {
    width: 64px;
    max-width: 64px;
    border-radius: 8px;
  }
  .site-name {
    font-size: 1.3rem;
  }
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
