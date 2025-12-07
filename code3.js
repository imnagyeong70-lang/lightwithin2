gdjs.Untitled_32scene3Code = {};
gdjs.Untitled_32scene3Code.localVariables = [];
gdjs.Untitled_32scene3Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene3Code.GDforObjects1= [];
gdjs.Untitled_32scene3Code.GDforObjects2= [];
gdjs.Untitled_32scene3Code.GDdooObjects1= [];
gdjs.Untitled_32scene3Code.GDdooObjects2= [];
gdjs.Untitled_32scene3Code.GDsplasObjects1= [];
gdjs.Untitled_32scene3Code.GDsplasObjects2= [];
gdjs.Untitled_32scene3Code.GDearthObjects1= [];
gdjs.Untitled_32scene3Code.GDearthObjects2= [];
gdjs.Untitled_32scene3Code.GDteaObjects1= [];
gdjs.Untitled_32scene3Code.GDteaObjects2= [];
gdjs.Untitled_32scene3Code.GDstarqObjects1= [];
gdjs.Untitled_32scene3Code.GDstarqObjects2= [];
gdjs.Untitled_32scene3Code.GDstarwObjects1= [];
gdjs.Untitled_32scene3Code.GDstarwObjects2= [];
gdjs.Untitled_32scene3Code.GDrediObjects1= [];
gdjs.Untitled_32scene3Code.GDrediObjects2= [];
gdjs.Untitled_32scene3Code.GDredsObjects1= [];
gdjs.Untitled_32scene3Code.GDredsObjects2= [];
gdjs.Untitled_32scene3Code.GDtreeObjects1= [];
gdjs.Untitled_32scene3Code.GDtreeObjects2= [];
gdjs.Untitled_32scene3Code.GDduyObjects1= [];
gdjs.Untitled_32scene3Code.GDduyObjects2= [];
gdjs.Untitled_32scene3Code.GDgrassObjects1= [];
gdjs.Untitled_32scene3Code.GDgrassObjects2= [];
gdjs.Untitled_32scene3Code.GDwalkObjects1= [];
gdjs.Untitled_32scene3Code.GDwalkObjects2= [];
gdjs.Untitled_32scene3Code.GDteboxObjects1= [];
gdjs.Untitled_32scene3Code.GDteboxObjects2= [];
gdjs.Untitled_32scene3Code.GDtextbObjects1= [];
gdjs.Untitled_32scene3Code.GDtextbObjects2= [];
gdjs.Untitled_32scene3Code.GDsopObjects1= [];
gdjs.Untitled_32scene3Code.GDsopObjects2= [];
gdjs.Untitled_32scene3Code.GDdasheObjects1= [];
gdjs.Untitled_32scene3Code.GDdasheObjects2= [];
gdjs.Untitled_32scene3Code.GDtiledObjects1= [];
gdjs.Untitled_32scene3Code.GDtiledObjects2= [];
gdjs.Untitled_32scene3Code.GDenqjsObjects1= [];
gdjs.Untitled_32scene3Code.GDenqjsObjects2= [];
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects1= [];
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects2= [];
gdjs.Untitled_32scene3Code.GDspahObjects1= [];
gdjs.Untitled_32scene3Code.GDspahObjects2= [];
gdjs.Untitled_32scene3Code.GDdxkdlObjects1= [];
gdjs.Untitled_32scene3Code.GDdxkdlObjects2= [];
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1= [];
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects2= [];
gdjs.Untitled_32scene3Code.GDgbwlObjects1= [];
gdjs.Untitled_32scene3Code.GDgbwlObjects2= [];
gdjs.Untitled_32scene3Code.GDanfObjects1= [];
gdjs.Untitled_32scene3Code.GDanfObjects2= [];


gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDrediObjects1Objects = Hashtable.newFrom({"redi": gdjs.Untitled_32scene3Code.GDrediObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDstarqObjects1Objects = Hashtable.newFrom({"starq": gdjs.Untitled_32scene3Code.GDstarqObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDdasheObjects1Objects = Hashtable.newFrom({"dashe": gdjs.Untitled_32scene3Code.GDdasheObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDenqjsObjects1Objects = Hashtable.newFrom({"enqjs": gdjs.Untitled_32scene3Code.GDenqjsObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDdasheObjects1Objects = Hashtable.newFrom({"dashe": gdjs.Untitled_32scene3Code.GDdasheObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDanfObjects1Objects = Hashtable.newFrom({"anf": gdjs.Untitled_32scene3Code.GDanfObjects1});
gdjs.Untitled_32scene3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dashe"), gdjs.Untitled_32scene3Code.GDdasheObjects1);
gdjs.copyArray(runtimeScene.getObjects("reds"), gdjs.Untitled_32scene3Code.GDredsObjects1);
gdjs.copyArray(runtimeScene.getObjects("sop"), gdjs.Untitled_32scene3Code.GDsopObjects1);
gdjs.copyArray(runtimeScene.getObjects("textb"), gdjs.Untitled_32scene3Code.GDtextbObjects1);
gdjs.copyArray(runtimeScene.getObjects("xkdnjjs"), gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDredsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDredsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDsopObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDsopObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDtextbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDtextbObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDdasheObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDdasheObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("redi"), gdjs.Untitled_32scene3Code.GDrediObjects1);
gdjs.copyArray(runtimeScene.getObjects("starq"), gdjs.Untitled_32scene3Code.GDstarqObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDrediObjects1Objects, gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDstarqObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32scene3Code.GDrediObjects1 */
gdjs.copyArray(runtimeScene.getObjects("reds"), gdjs.Untitled_32scene3Code.GDredsObjects1);
gdjs.copyArray(runtimeScene.getObjects("sop"), gdjs.Untitled_32scene3Code.GDsopObjects1);
/* Reuse gdjs.Untitled_32scene3Code.GDstarqObjects1 */
gdjs.copyArray(runtimeScene.getObjects("textb"), gdjs.Untitled_32scene3Code.GDtextbObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "별 수집.mp3", false, 100, 1);
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDstarqObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDstarqObjects1[i].setColor("0;68;148");
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDrediObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDrediObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDredsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDredsObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDtextbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDtextbObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDsopObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDsopObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "2");
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDstarqObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDstarqObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "2") >= 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dashe"), gdjs.Untitled_32scene3Code.GDdasheObjects1);
gdjs.copyArray(runtimeScene.getObjects("reds"), gdjs.Untitled_32scene3Code.GDredsObjects1);
gdjs.copyArray(runtimeScene.getObjects("textb"), gdjs.Untitled_32scene3Code.GDtextbObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDredsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDredsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDtextbObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDtextbObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDdasheObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDdasheObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("dashe"), gdjs.Untitled_32scene3Code.GDdasheObjects1);
gdjs.copyArray(runtimeScene.getObjects("enqjs"), gdjs.Untitled_32scene3Code.GDenqjsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDdasheObjects1Objects, gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDenqjsObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32scene3Code.GDenqjsObjects1 */
gdjs.copyArray(runtimeScene.getObjects("xkdnjjs"), gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDenqjsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDenqjsObjects1[i].setColor("0;68;148");
}
}
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("anf"), gdjs.Untitled_32scene3Code.GDanfObjects1);
gdjs.copyArray(runtimeScene.getObjects("dashe"), gdjs.Untitled_32scene3Code.GDdasheObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDdasheObjects1Objects, gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDanfObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene4", false);
}
}

}


};

gdjs.Untitled_32scene3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene3Code.GDforObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDforObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdooObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdooObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDsplasObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDsplasObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDearthObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDearthObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDteaObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDteaObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDstarqObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDstarqObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDstarwObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDstarwObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDrediObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDrediObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDredsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDredsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtreeObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtreeObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDduyObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDduyObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDgrassObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDgrassObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDwalkObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDwalkObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDteboxObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDteboxObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtextbObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtextbObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDsopObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDsopObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdasheObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdasheObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtiledObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtiledObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDenqjsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDenqjsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDspahObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDspahObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdxkdlObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdxkdlObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDgbwlObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDgbwlObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDanfObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDanfObjects2.length = 0;

gdjs.Untitled_32scene3Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene3Code.GDforObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDforObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdooObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdooObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDsplasObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDsplasObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDearthObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDearthObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDteaObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDteaObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDstarqObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDstarqObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDstarwObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDstarwObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDrediObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDrediObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDredsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDredsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtreeObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtreeObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDduyObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDduyObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDgrassObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDgrassObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDwalkObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDwalkObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDteboxObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDteboxObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtextbObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtextbObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDsopObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDsopObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdasheObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdasheObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDtiledObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDtiledObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDenqjsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDenqjsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDehdrmfkalObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDspahObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDspahObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDdxkdlObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDdxkdlObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDxkdnjjsObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDgbwlObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDgbwlObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDanfObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDanfObjects2.length = 0;


return;

}

gdjs['Untitled_32scene3Code'] = gdjs.Untitled_32scene3Code;
