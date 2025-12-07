export async function GET(req, res) {


  // Make a note we are on

  // the api. This goes to the console.

  console.log("in the api page")



  // get the values

  // that were sent across to us.

  const { searchParams } = new URL(req.url)

  const email = searchParams.get('email')

  const pass = searchParams.get('pass')

  const pnumber = searchParams.get('pnumber')

  const address = searchParams.get('address')

  const username = searchParams.get('username')

  const bday = searchParams.get('bday')




  console.log(email);

  console.log(pass);

  console.log(pnumber);

  console.log(address);

  console.log(username);

  console.log(bday);






  // database call goes here


  // at the end of the process we need to send something back.

  return Response.json({ "data":"valid" })

}

