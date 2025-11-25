// przykładowe dane wejściowe: lista maili z załącznikami
const items = [
  {
    json: {
      id: "mail_1",
      date: "2025-11-24"
    },
    binary: {
      attachment_0: {
        fileName: "raport.pdf",
        data: Buffer.from("To jest przykładowa zawartość pliku PDF").toString("base64")
      },
      attachment_1: {
        fileName: "obrazek.png",
        data: Buffer.from("Tutaj są bajty obrazka").toString("base64")
      } 
      
    }
  },
  {
    json: {
      id: "mail_2",
      date: "2025-11-23"
    },
    binary: {
      attachment_0: {
        fileName: "prezentacja.pptx",
        data: Buffer.from("Zawartość prezentacji").toString("base64")
      }
    }
  }
];

// Twój skrypt: rozbij każdy załącznik na osobny element i policz rozmiar
const result = items.flatMap(item => {
  return Object.entries(item.binary).map(([key, value]) => {
    // policz rozmiar z base64
    const size = Buffer.from(value.data, "base64").length;

    return {
      json: {
        attachmentName: key,
        mailId: item.json.id,
        date: item.json.date,
        fileName: value.fileName,
        fileSize: size   // faktyczny rozmiar w bajtach
      },
      binary: {
        data: value
      }
    };
  });
});

// Wyświetl wyniki w konsoli
console.log("Rozbite załączniki:");
console.log(JSON.stringify(result, null, 2));