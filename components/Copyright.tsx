const Copyright = () => {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <p>
      {' '}
      Copyright &copy; {year} | Parivest.com is the property of Parivest
      Technologies Limited, a company duly registered with the Corporate Affairs
      Commission with RC Number 1776756. All investments are held through our
      Cooperative Society License Number 18052.
    </p>
  );
};

export { Copyright };
