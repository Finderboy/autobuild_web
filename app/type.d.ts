declare module "*.css" {
  const classes: { [className: string]: string };
  export default classes;
}
declare module "*.scss" {
  const classes: { [className: string]: string };
  export default classes;
}
declare module "*.png" {
  const value: string;
  export default value;
}
declare module "*/settings.json" {
  const value: {
    colorWeek: boolean;
    navbar: boolean;
    menu: boolean;
    footer: boolean;
    themeColor: string;
    menuWidth: number;
  };

  export default value;
}
