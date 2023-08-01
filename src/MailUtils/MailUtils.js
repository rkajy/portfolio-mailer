const { WORKSPACE_PATH } = require('../../env.js')


const MAIL_DEFAULT = {
    id:'envoi_mail',
    route: '',
    template: WORKSPACE_PATH + '/templates/mail/'
};

const MAIL_TEST = {
    id:'mail_test',
    route:'/sendTest',
    template: WORKSPACE_PATH + '/templates/mail/' + 'test/test.ejs'
};

const MAIL_BIENVENUE = {
    id:'mail_bienvenue',
    route:'',
    template: 'bienvenue/bienvenue.ejs'
};
/*
export const MAIL_INFORMATIONS = {
    id:'mail_informations',
    route: '',
    template: 'informations/informations.ejs'
};

export const MAIL_MOT_DE_PASSE_OUBLIE = 'mail_mot_de_passe_oublie';

export const MAIL_SUIVI_DE_COMMANDE     = 'mail_suivi_de_commande';
*/
/*export const TEMPLATE_MAIL_PAR_ID = {
    MAIL_TEST: 'test/test.ejs',
    MAIL_BIENVENUE: 'bienvenue/bienvenue.ejs',
    MAIL_INFORMATIONS: 'informations/informations.ejs',
}*/

module.exports = {
    MAIL_DEFAULT,
    MAIL_TEST,
    MAIL_BIENVENUE
}