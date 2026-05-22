
function stringCleaner(value){
    if (!value) return "";

    return value.replaceAll('"', '').trim();
}

module.exports = {

    stringCleaner

};